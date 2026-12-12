---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Listbox**: Remove `focused` from the item state. Use `highlighted`, which is set while the list has any focus, or
  `focusVisible` for keyboard focus.

  ```diff
  - const { focused } = useListboxItemContext()
  + const { highlighted } = useListboxItemContext()
  ```

- **Listbox**: Add `pageSize` to move the highlight with Page Up and Page Down (default `10`).
- **Listbox**: Add `reason` to the `onValueChange` details (`item-select`, `select-all`, `keyboard`, `escape-key`,
  `script`) and the `onHighlightChange` details (`pointer`, `keyboard`, `typeahead`, `script`).
- **Listbox**: Show `data-highlighted` while the list has any focus, including after a click, and add
  `data-focus-visible` to the highlighted item during keyboard focus.
- **Listbox**: `selectAll()` and `Ctrl/Cmd+A` skip disabled items. A disabled listbox leaves the tab order and gets
  `data-disabled` and `aria-disabled`.
