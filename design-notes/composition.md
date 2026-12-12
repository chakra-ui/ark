# Composition

## `render` over `asChild`

`render` is how a part renders a different element or a custom component in React, Solid, Svelte and Vue. It receives
the part's props and its state:

```tsx
<Menu.Item render={(props, state) => <a {...props} data-active={state.highlighted} href="/settings" />} />
```

`asChild` stays in v6, marked `@deprecated`. Don't remove it and don't un-deprecate it; new docs and examples use
`render`.

## Web composes with `as-child`

`@ark-ui/web` has no JS `render` property. A part picks its target with `as-child`, so the composition is visible in
the markup instead of hidden in JavaScript:

```html
<ark-menu-item value="settings" as-child>
  <a href="/settings">Settings</a>
</ark-menu-item>
```

Parts choose their target through the shared `asChild()` and `wrapped()` helpers in `packages/web/src/utils/define.ts`,
so a change there affects every part. In web docs, keep `render`, part-state and factory sections framework-only.

Tags-input and combobox aren't composed on web. Zag's combobox is getting tags built in, and web will use that instead.
