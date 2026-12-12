---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **FloatingPanel**: Remove `getAnchorPosition`. Pass the function to `defaultPosition` instead; it runs on each open,
  gets the panel's `size`, and can return `undefined` to center the panel. The `FloatingPanelAnchorPositionDetails` type
  is now `FloatingPanelOpenPositionDetails`.

  ```diff
  - <FloatingPanel.Root getAnchorPosition={({ triggerRect }) => ({ x, y })}>
  + <FloatingPanel.Root defaultPosition={({ triggerRect }) => ({ x, y })}>
  ```

- **FloatingPanel**: Remove `restoreFocus`. Use `finalFocusEl={false}` instead. In Web, the `restore-focus` attribute is
  gone.
- **FloatingPanel**: Rename the `FloatingPanelHandlePosition` type to `FloatingPanelHandlePlacement`.
