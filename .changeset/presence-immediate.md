---
'@ark-ui/vue': patch
'@ark-ui/web': patch
---

- **Tabs**: Fix the old panel showing alongside the new one for a frame when switching tabs. Vue's `usePresence` now
  passes `immediate` to the machine, and web tab content hides its old panel in the same frame.
