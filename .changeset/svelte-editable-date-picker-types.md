---
'@ark-ui/svelte': patch
---

- **Editable / DatePicker**: Fixed Svelte `EditableRootProps` to extend `PolymorphicProps<'div'>` (enabling `asChild` typing) and allowed `children` snippet prop on `DatePicker.ValueText`.
