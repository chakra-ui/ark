---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Switch**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).
- **Switch**: Add `role="switch"` to the hidden input, so screen readers announce a switch.
