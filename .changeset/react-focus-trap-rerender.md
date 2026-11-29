---
'@ark-ui/react': patch
---

**FocusTrap**: The trap no longer deactivates and reactivates on every re-render of its parent, which fired
`onDeactivate` and `onActivate` again and could move focus.
