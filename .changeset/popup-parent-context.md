---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
---

- **Dialog, Drawer, Popover, Menu, DatePicker, ColorPicker**: A popup rendered inside another popup's `Root` now knows
  its parent even when a portal moves it out of the parent's DOM and it opens without a trigger, so closing the parent
  closes it with the `parent-close` reason. `parentId` is no longer a prop: the Root passes it through context.
