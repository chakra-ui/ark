---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Format**: Prefix the `Intl` options of `Format.Number` and `Format.RelativeTime` with `format`, so `style` no longer
  clashes with the CSS attribute. On the web, the attributes are `format-style`, `format-currency` and so on.

  ```diff
  - <Format.Number value={1234.45} style="currency" currency="USD" />
  + <Format.Number value={1234.45} formatStyle="currency" formatCurrency="USD" />
  ```
