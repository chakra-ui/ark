---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
---

- **FloatingPanel**: Remove `getAnchorPosition`. Pass the function to `defaultPosition` instead; it runs on each open,
  gets the panel's `size`, and can return `undefined` to center the panel. The `FloatingPanelAnchorPositionDetails` type
  is now `FloatingPanelOpenPositionDetails`.

  ```diff
  - <FloatingPanel.Root getAnchorPosition={({ triggerRect }) => ({ x, y })}>
  + <FloatingPanel.Root defaultPosition={({ triggerRect }) => ({ x, y })}>
  ```

- **FloatingPanel**: Remove `restoreFocus`. Use `finalFocusEl={false}` instead.
- **FloatingPanel**: Rename the `FloatingPanelHandlePosition` type to `FloatingPanelHandlePlacement`.
