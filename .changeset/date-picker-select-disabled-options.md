---
'@ark-ui/react': patch
'@ark-ui/solid': patch
'@ark-ui/svelte': patch
'@ark-ui/vue': patch
---

- **DatePicker**: `MonthSelect` and `YearSelect` disable the options outside `min` and `max`, so they can no longer be
  picked.
