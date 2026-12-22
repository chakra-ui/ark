---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Select, Combobox, Listbox**: Add a `SelectAll` part, an option at the top of the list that selects every enabled
  item, or clears them when all are picked. Arrow keys reach it, it gets `data-state="indeterminate"` when only some
  items are picked, and it's hidden unless the component allows multiple values. In Combobox it selects the items that
  match the input.
- **Select**: Add `Input` and `Empty` parts to search a long list. Filter the collection as people type, set
  `popupType="dialog"`, and `Select.Empty` shows its children when nothing matches.
- **Select (web)**: Add the `popup-type` attribute.
