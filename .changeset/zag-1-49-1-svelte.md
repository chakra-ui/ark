---
'@ark-ui/svelte': patch
---

- **Svelte**: Fix inputs focused on mount not entering their focused state or handling typing.
- **Svelte**: Fix a stale value and a `derived_inert` warning when a component reads a `$derived` prop after it
  unmounts.
- **Date Picker**: Fix text typed into an empty input being cleared when the input re-renders, for example when
  `invalid` changes.
- **Tree View**: Fix Shift+ArrowDown and Shift+ArrowUp extending the selection one node too far.
