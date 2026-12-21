---
'@ark-ui/react': patch
'@ark-ui/solid': patch
'@ark-ui/svelte': patch
'@ark-ui/vue': patch
'@ark-ui/web': patch
---

- **Tooltip**: Fix a controlled tooltip opening without asking when the pointer moves onto it right after another
  tooltip closed. It now calls `onOpenChange` and waits for `open` to change, so it can refuse the open.
