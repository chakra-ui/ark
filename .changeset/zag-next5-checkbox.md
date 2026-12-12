---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Checkbox**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).
- **Checkbox**: Fix `setChecked` and `toggleChecked` on a controlled checkbox reporting a second change that undid the
  first.
