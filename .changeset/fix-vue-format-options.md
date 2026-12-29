---
'@ark-ui/vue': patch
---

- **Format**
  - Fix `Format.RelativeTime` throwing when it gets a style. Use `format-style`.
  - Add the missing options to `Format.Number`, such as `format-style`, `format-currency` and
    `format-maximum-fraction-digits`.
