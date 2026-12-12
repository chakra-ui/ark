---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **PinInput**: Rename `type` to `validationType` (`validation-type` in `@ark-ui/web`).
- **PinInput**: Remove the `placeholder` prop. Inputs no longer show `○` by default; set `placeholder` on each
  `PinInput.Input`.

  ```diff
  - <PinInput.Root placeholder="*">
  -   <PinInput.Input index={0} />
  + <PinInput.Root>
  +   <PinInput.Input index={0} placeholder="*" />
  ```

- **PinInput**: Remove `setValueAtIndex` from the API. Pass the full value to `setValue`.
- **PinInput**: Add `inputMode` to choose the touch keyboard. Inside `Field.Root`, the field's helper and error text
  now describe the inputs.
- **PinInput**: Add `reason` to the `onValueChange`, `onValueComplete` and `onValueInvalid` details. `onValueComplete`
  fires whenever a user change leaves the code full, and not when the `value` prop fills it.
