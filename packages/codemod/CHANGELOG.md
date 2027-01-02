# @ark-ui/codemod

## [6.0.0-next.2] - 2027-01-02

### Fixed

- Add `format-style`, which renames `style` to `formatStyle` on `Format.Number` and `Format.RelativeTime`.
- Fix prop renames breaking or skipping shorthand props, such as `:slide-count` in Vue and `{slideCount}` in Svelte.
- Fix Svelte prop renames hanging when a tag has a comment between its props.

## [6.0.0-next.1] - 2026-12-27

### Fixed

- `css/data-attributes` now also rewrites the attributes zag v2 renamed:
  - tree-view parts (`branch*` and `item*`, except `item-indicator`) become their `node*`, `indent-guide` and
    `node-expand-trigger` names;
  - JsonTreeView selectors move onto the tree view's attributes;
  - the image cropper handle's `data-position` and the floating panel resize trigger's `data-axis` become
    `data-placement`.
- Add `field-indicator` for every framework: `Field.RequiredIndicator` becomes `Field.Indicator type="required"`.

- `css/data-attributes` renames the field `input`, `textarea` and `select` parts to `control`, and `required-indicator`
  to `indicator`.
- `react/as-child-to-render` no longer over-indents a multi-line child it moves into `render`. The child's lines now
  line up under the part, and multi-line template literals inside it are left as they were.

- `css/data-attributes` now also runs on `.vue`, `.svelte`, `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs` and `.cjs` files, so
  scope/part selectors in `<style>` blocks, style objects, CSS-in-JS template literals and `querySelector` strings are
  merged too. In those files `[data-state="on"]` is only rewritten to `[data-pressed]` when it follows a toggle or
  toggle-group item selector.
- Add `listbox-highlight-on-hover`, which removes `highlightOnHover` from `Listbox.Item` and reports any value other
  than `true`.
- Fix `css/data-attributes` rewriting removed tree-view parts like `node-checkbox-indicator` to selectors that match
  nothing. It now leaves them and reports them.
- Fixed the prop-rename transforms (`carousel-props`, `pin-input-count`, `tags-input-editable` and the rest) and
  `css/data-attributes` skipping every file that didn't contain `asChild`. Once `as-child-to-render` had removed it,
  they changed nothing.

- Fixed prop renames not applying to aliased components (`import { PinInput as StyledPinInput }`) and to flat part
  imports (`<CarouselRoot />`), and wrongly applying to another component imported under a matching name
  (`import { Tabs as Carousel }`). Applies to React, Solid, Vue and Svelte.

- Fixed `--cross-file` missing components reached through a namespace re-export (`export * as Drawer from './drawer'`)
  or a namespace import (`import * as Checkbox from './checkbox'`). Those sites were skipped without being reported. A
  namespace now resolves the part you use (`Drawer.Trigger`), not every export of the module.

- `as-child-to-render` (React) now converts a child that is a conditional between two elements
  (`{hero ? <Button /> : <IconButton />}`) instead of reporting it.

- `--cross-file` runs are much faster: imports are resolved without building a TypeScript program for every file.
- Add prop-rename transforms for the zag next.5 renames: `date-picker-unavailable`, `floating-panel-default-position`,
  `image-cropper-default-crop`, `pin-input-validation-type`, `tags-input-normalize-value` and `item-remove-trigger`.

- Stop renaming Carousel `padding` to `itemSpacing`, which v6 no longer has. `padding` is left for you to move to CSS.
- Add transforms for the zag next.5 changes that map one to one: `final-focus` (`restoreFocus={false}` →
  `finalFocusEl={false}`, and Popover `autoFocus={false}` → `initialFocusEl={false}`), `rating-group-step` (`allowHalf`
  → `step={0.5}`), `editable-activation-mode` (`"none"` → `"manual"`), `file-upload-page-drop`
  (`preventDocumentDrop={false}` → `pageDropBehavior="allow"`), `combobox-auto-highlight`
  (`inputBehavior="autohighlight"` → `autoHighlight`) and `virtualizer-measure` (removes `measure`). A value they can't
  map, such as a variable, is left in place and reported.

- Add `manual-props`, which changes nothing and lists every removed prop that needs a hand rewrite, such as the
  outside-dismiss props replaced by `dismissable`, `trapFocus` and `preventScroll` replaced by `modal`, and the Editable
  props that moved to your own state.

## [6.0.0-next.0] - 2026-10-05

### Added

- Add `@ark-ui/codemod`, a CLI for migrating Ark UI codebases between versions.
  ```sh
  npx @ark-ui/codemod list
  npx @ark-ui/codemod react/as-child-to-render "src/**/*.tsx" --dry
  ```
  Ships the `asChild` → `render` migration as one transform per framework, because the shape of the change differs:
  React and Vue move the child element into a prop or a slot, while Solid and Svelte are renames with a signature
  change. `--dry` prints a diff and writes nothing. Without it the codemod refuses to run on a dirty working tree, so a
  bad run is one `git checkout` away. Anything ambiguous is left alone and reported with a file and a reason rather than
  guessed.
- Add prop-rename and data-attribute transforms alongside `as-child-to-render`. Prop renames ship for every framework —
  `react/*`, `solid/*`, `svelte/*`, and `vue/*` — driven by the zag v2 changes: `carousel-props` (`slideCount` →
  `count`, `autoplay` → `autoPlay`, `padding` → `itemSpacing`), `floating-panel-placement`, `image-cropper-placement`,
  `tabs-virtual-focus` (inverts the value), `popover-portalled`, `tags-input-editable` (preserves the old default), and
  `pin-input-count` (renames `length`, or flags a missing `count`). `css/data-attributes` rewrites stylesheets for the
  merged `data-{scope}-{part}` attribute, toggle `[data-state="on"]` → `[data-pressed]`, and the removed `data-focus` on
  toggle-group and toolbar.
  ```sh
  npx @ark-ui/codemod react/carousel-props "src/**/*.tsx" --dry
  npx @ark-ui/codemod css/data-attributes "src/**/*.css" --dry
  ```
  Changes that reshape markup — the popover `Portal` wrapper and the `Combobox`/`Listbox`/`Select` `content` → `list`
  split — are left to do by hand and called out in the upgrade guide.

### Fixed

- Fix and harden the `as-child-to-render` transforms.
  - Solid's `render` prop takes the same props **function** as `asChild`, so it must be called (`{...props()}`) to
    spread the part's props. The transform was rewriting `props()` to `props`, which spread the function itself and
    forwarded nothing (including the child's own content). It is now a pure rename that leaves the callback body
    untouched.
  - The React, Solid and Vue transforms now act only on Ark UI components — elements whose tag resolves to an
    `@ark-ui/*` import (following aliases) — instead of any element that happens to use `asChild`, so a Radix or other
    library's `asChild` in the same file is left alone. The Svelte transform keys off the Ark-specific `asChild` snippet
    name.
  - A `--cross-file` flag (React and Solid) resolves Ark parts imported through local barrels/re-exports back to
    `@ark-ui/*` — direct, transitive, aliased, `export *`, and import-then-reexport chains — so wrapped imports migrate
    too.
  - React skips an element that already has a `render` prop rather than emitting two.
- Resolve Ark parts reached through factory wrappers, not just re-exports. A local `styled(ark.button)` component, a
  `forwardRef`/function wrapper that renders one, and chains of these across files (following path aliases via the
  nearest `tsconfig.json`) now count as Ark components, so `<Button asChild>` migrates when `Button` bottoms out at an
  `@ark-ui/*` part. In-file wrappers are recognised without `--cross-file`; wrapper chains that cross files need it.
