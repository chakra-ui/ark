---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **DatePicker**: Rename `isDateUnavailable` to `unavailable`. It takes a date, a `{ start, end }` span,
  `{ weekday: [0, 6] }`, a function, or a list of these. In Web, set the `unavailable` property.

  ```diff
  - <DatePicker.Root isDateUnavailable={isWeekend}>
  + <DatePicker.Root unavailable={isWeekend}>
  ```

- **DatePicker**: Rename `outsideDaySelectable` to `allowOutsideDaySelection`. In Web, the attribute is now
  `allow-outside-day-selection`.
- **DatePicker**: Default `timeZone` to the browser's time zone instead of `"UTC"`. Pass `timeZone="UTC"` for the old
  behavior.
- **DatePicker**: Days blocked by `unavailable` get only `data-unavailable`, and days outside `min`/`max` get only
  `data-disabled`. A range can no longer span an unavailable date unless `allowUnavailableInRange` is set.
- **DatePicker**: `data-range-start`, `data-range-end` and `data-in-range` follow the hover preview while it shows.
  `data-hover-range-start` and `data-hover-range-end` are removed; use `data-in-hover-range` to style the preview.
- **DatePicker**: Add `allowUnavailableInRange`, `initialFocusEl`, `finalFocusEl`, `parentId`, and `persistentElements`
  props.
