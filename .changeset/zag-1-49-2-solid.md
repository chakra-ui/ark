---
'@ark-ui/solid': patch
---

- **Solid**: Fix `mergeProps` defining non-configurable getters, which crashed Solid DevTools with "Cannot redefine
  property".
