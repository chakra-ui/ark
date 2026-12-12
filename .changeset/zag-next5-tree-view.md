---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **TreeView**: Add `reason` to the `onSelectionChange`, `onExpandedChange` and `onCheckedChange` details.
- **TreeView**: Remove `aria-current` from selected nodes. `aria-selected` already marks them.
- **TreeView**: Label `TreeView.NodeCheckbox` with its node's text.
- **TreeView**: Fix `*` adding leaf nodes to the expanded value, `Ctrl+A` select-all on Windows and Linux, and
  `api.select([...])` selecting several nodes in single selection.
