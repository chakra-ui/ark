---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Toolbar**: Add the Toolbar component, a row of controls that shares one tab stop and moves focus with the arrow
  keys. It has `Root`, `Group`, `Separator`, `Item`, `Link` and `Input` parts, and composes with `Menu` and
  `NumberInput` through `render`. A `ToggleGroup` or `SegmentGroup` placed inside joins its arrow-key navigation. Call
  `focus(value)` to move focus to an item. On web, use `<ark-toolbar>` with `<ark-toolbar-item>`, `<ark-toolbar-group>`,
  `<ark-toolbar-separator>`, `<ark-toolbar-link>` and `<ark-toolbar-input>`.
