---
'@ark-ui/react': patch
'@ark-ui/solid': patch
'@ark-ui/svelte': patch
'@ark-ui/vue': patch
'@ark-ui/web': patch
---

Update Zag.js to 2.0.0-next.7.

- **DatePicker**: `api.format()` uses the picker's `timeZone` instead of the host's, so it no longer shows the previous
  or next day. Preset triggers are labelled with dates in the picker's `locale` and `timeZone`, such as "select March 9,
  2025 to March 15, 2025", and the `thisWeek` and `lastWeek` presets follow `startOfWeek`.
- **DateInput**: Typing in the era segment can switch to another era.
- **Editable**: In React, clearing the whole input updates the draft, so committing saves the empty text.
- **Combobox**: In React, `onChange` fires when the first edit after setting the input value from code matches the
  earlier text.
- **Slider**: The thumb of a read-only slider sets `data-readonly`.
- **Menu, Listbox, ColorPicker, SignaturePad**: No focus ring after pointer interaction.
