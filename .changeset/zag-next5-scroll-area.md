---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **ScrollArea**: Rename the `--thumb-width`, `--thumb-height`, `--corner-width` and `--corner-height` CSS variables to
  `--scroll-area-thumb-width`, `--scroll-area-thumb-height`, `--scroll-area-corner-width` and
  `--scroll-area-corner-height`.
- **ScrollArea**: Add `orientation` (`"vertical"`, `"horizontal"` or `"both"`) and `edgeThreshold`. A vertical area no
  longer sets `min-width: fit-content` on its content, so long text can truncate.
