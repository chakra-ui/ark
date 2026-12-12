---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Tooltip**: Remove `closeOnPointerDown`. `closeOnClick` closes the tooltip on a pointer press and on keyboard
  activation. In Web, the `close-on-pointer-down` attribute is removed.
- **Tooltip**: Remove `closeOnEscape` and `closeOnScroll`. <kbd>Escape</kbd> always closes the tooltip, and scrolling
  closes only a tooltip the pointer opened.
- **Tooltip**: Remove the `aria-label` prop. Set `aria-label` on `Tooltip.Content` instead.
- **Tooltip**: Default `interactive` to `true`, so the tooltip stays open while the pointer moves onto its content. In
  Web, `interactive="false"` turns it off.

  ```diff
  - <Tooltip.Root>
  + <Tooltip.Root interactive={false}>
  ```
