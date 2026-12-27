---
'@ark-ui/vue': patch
---

- **PasswordInput**: Fix `PasswordInput.Context`, which required an unused `value` prop. It now only exposes the context
  through its default slot, like the other `Context` components.
