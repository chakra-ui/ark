---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Select**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`, a boolean or
  a function given the `reason` and `target`. Return `false` to keep it open. The `SelectFocusOutsideEvent`,
  `SelectInteractOutsideEvent` and `SelectPointerDownOutsideEvent` types are gone; use `SelectDismissDetails`.

  ```diff
  - <Select.Root onInteractOutside={(e) => e.preventDefault()}>
  + <Select.Root dismissable={({ reason }) => !['interact-outside', 'focus-outside'].includes(reason)}>
  ```

  In Vue, the `focusOutside`, `interactOutside` and `pointerDownOutside` emits are removed. In Web, the
  `pointerdownoutside`, `focusoutside` and `interactoutside` events are removed; set the `dismissable` property.

- **Select**: Add `maxSelected`, `pageSize`, and `finalFocusEl` props, and allow `false` for `initialFocusEl`.
