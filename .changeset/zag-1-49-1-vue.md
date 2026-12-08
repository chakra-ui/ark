---
'@ark-ui/vue': patch
---

- **Signature Pad**: Fix `onDrawEnd` receiving the previous `paths` when `paths` is controlled, both after a stroke and
  after clearing.
- **Tree View**: Fix Shift+ArrowDown and Shift+ArrowUp extending the selection one node too far.
