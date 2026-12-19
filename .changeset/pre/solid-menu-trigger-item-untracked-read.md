---
'@ark-ui/solid': patch
---

- **Menu**: Fix `Menu.TriggerItem` reading its `data-value` outside a tracking scope, which made Solid warn
  `STRICT_READ_UNTRACKED` each time a submenu trigger rendered.
