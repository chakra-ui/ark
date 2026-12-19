---
'@ark-ui/vue': patch
---

- **Presence**: Content that starts open with `unmountOnExit` now unmounts when it closes. This affects every component
  built on presence, such as Dialog, Popover, Menu, Select, Tabs, Tooltip and Swap.
- **DownloadTrigger**: Your `onClick` now runs before the download, so calling `event.preventDefault()` stops it.
