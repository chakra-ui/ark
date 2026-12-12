---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **DateInput**: Rename `isDateUnavailable` to `unavailable`. It takes a date, a `{ start, end }` span,
  `{ weekday: [0, 6] }`, a function, or a list of these. In Web, set the `unavailable` property.

  ```diff
  - <DateInput.Root isDateUnavailable={isWeekend}>
  + <DateInput.Root unavailable={isWeekend}>
  ```

- **DateInput**: Default `timeZone` to the browser's time zone instead of `"UTC"`. Pass `timeZone="UTC"` for the old
  behavior.
- **DateInput**: Submit a range's dates under `name`, instead of `name[0]` and `name[1]`. `DateInput.HiddenInput` now
  renders a visually hidden text input instead of `type="hidden"`.
