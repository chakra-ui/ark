---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
---

- **Dialog, Drawer, Popover, Menu, DatePicker, ColorPicker**: A popup rendered inside another popup's `Root` or
  `RootProvider` now knows its parent even when a portal moves it out of the parent's DOM and it opens without a
  trigger, so closing the parent closes it with the `parent-close` reason. `parentId` is no longer a prop: the parent
  passes its id through context.
- The `use*` hooks of these popups return `id`, the machine's id, which `Root` and `RootProvider` pass to nested popups.
