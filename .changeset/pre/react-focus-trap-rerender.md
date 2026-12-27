---
'@ark-ui/react': patch
---

**FocusTrap**: The trap no longer deactivates and reactivates on every re-render of its parent, which fired
`onDeactivate` and `onActivate` again and could move focus. Callbacks and function options always use their latest
value; other options are read when the trap starts.
