# Zag alignment

Ark is the framework layer over Zag's machines. Most API questions are answered by "what does Zag do", and this note
records the few places where Ark answers differently.

## Follow Zag's API

- Mirror the machine's props, parts and names. When Zag renames or removes a prop, part or type, Ark does the same in
  the release that picks up that Zag version, with a changeset and an upgrade-guide entry.
- When Zag moves behavior to a new machine, Ark moves with it and keeps its own component name. In 2.0.0-next.5 Zag
  moved the sliding indicator out of `@zag-js/radio-group` into `@zag-js/segmented-control`, so `SegmentGroup` now
  builds on segmented-control.
- Re-export Zag's types under the component's name in the barrel and bare in the namespace:

  ```ts
  export type { DismissDetails as DialogDismissDetails } from '@zag-js/dialog' // index.ts
  export type { DismissDetails } from '@zag-js/dialog' // dialog.ts → Dialog.DismissDetails
  ```

- Re-export the helpers Zag ships for a prop, from the same components Zag exports them from. `isDismissedFromInside`
  comes from Dialog, Drawer and Popover because `@zag-js/dialog`, `drawer` and `popover` export it. Don't add helpers or
  types Zag doesn't have; a user can still reach them, like `DialogDismissDetails['reason']`.
- Export a part's state type in the same change that wires it, so users can type `render={(props, state) => …}`.

## Where Ark differs

**Props a provider fills stay private.** Ark sets `dir` from `LocaleProvider`, `getRootNode` from `EnvironmentProvider`,
`field` (plus the label and control `ids`) from `Field.Root`, and a popup's `parentId` from the enclosing popup's `Root`
or `RootProvider`, which read it from the `id` the popup hooks return. The hook's props type omits them:

```ts
export interface UseCheckboxProps extends Optional<Omit<checkbox.Props, 'dir' | 'field' | 'getRootNode'>, 'id'> {}
```

Don't add a second, public way to wire something a provider already wires. A new escape hatch needs a concrete case
first; adding a prop later is not a breaking change, removing one is.

**Value-only components take `value` alone.** The `value` / `defaultValue` / `onValueChange` triad is for state the
component changes itself. Progress, Meter and NumberFlow never change their own value, so (following Zag next.5) they
take `value` and nothing else. Editable keeps the text in user state too: `getValueText` reads it, `onCommit` reports
the edit.

## Wiring a new root prop

Zag adding a root prop breaks the typecheck until each package knows about it:

- **React, Solid, Svelte:** the `createSplitProps` key lists are exhaustive and type-checked. Add the key, or add it to
  the hook's `Omit` if a provider fills it.
- **Vue:** add it to the props type. Give booleans, and props that accept `false`, an `undefined` default: Vue casts a
  missing boolean prop to `false`, which silently turns the feature on or off. (`finalFocusEl` typed as `… | false`
  without a default kept focus from returning to the trigger.)
- **Web:** an attribute and a property for serializable values; a property only for functions.

## Patching Zag

- Fix a bug where it starts: the machine or component logic, not the framework adapters, bindings, `@zag-js/core` or a
  shared utility. A shared-layer change alters every machine to cover one component's mistake.
- Until the fix ships, carry it in `patches/` against the exact Zag version (`patchedDependencies` in the root
  `package.json`), and open the Zag PR.
- On every Zag bump, check each patch against the published tarball, not just the changelog, and drop the ones that
  shipped.
- Pin each `@zag-js/*` dependency to a version that exists. A prerelease only publishes the packages that changed, and
  packages Zag removes stop getting versions at all.
