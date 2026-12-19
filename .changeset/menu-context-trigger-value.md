---
'@ark-ui/react': patch
'@ark-ui/solid': patch
'@ark-ui/svelte': patch
'@ark-ui/vue': patch
'@ark-ui/web': patch
---

- **Menu**: Forward `value` on `Menu.ContextTrigger` the same way `Menu.Trigger` does. In web, set it with the `value`
  attribute on `ark-menu-context-trigger`.
