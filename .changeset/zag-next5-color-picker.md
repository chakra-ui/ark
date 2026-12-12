---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **ColorPicker**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`, a
  boolean or a function given the `reason` and `target`. The `ColorPickerFocusOutsideEvent`,
  `ColorPickerInteractOutsideEvent` and `ColorPickerPointerDownOutsideEvent` types are gone; use
  `ColorPickerDismissDetails`. In Vue, the matching emits are removed. In Web, the matching events are removed; set the
  `dismissable` property.
- **ColorPicker**: Remove `openAutoFocus`. Use `initialFocusEl` instead. In Web, the `open-auto-focus` attribute is
  gone.

  ```diff
  - <ColorPicker.Root openAutoFocus={false}>
  + <ColorPicker.Root initialFocusEl={false}>
  ```

- **ColorPicker**: Add `gamut`, `translations`, `parentId`, `persistentElements`, and `finalFocusEl` props, and
  `label` on `ColorPicker.SwatchTrigger`.
