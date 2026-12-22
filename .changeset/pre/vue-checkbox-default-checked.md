---
'@ark-ui/vue': patch
---

- **Checkbox**: Fix `<Checkbox.Root default-checked>` and `<Checkbox.Root checked>` without a value rendering unchecked.
  Vue now reads the bare attribute as `true`.
