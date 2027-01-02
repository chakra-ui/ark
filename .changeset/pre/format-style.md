---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Format**: Rename the `style` prop of `Format.Number` and `Format.RelativeTime` to `formatStyle`, so it no longer
  clashes with the CSS attribute. On the web, the attribute is `format-style`.

  ```diff
  - <Format.Number value={1234.45} style="currency" currency="USD" />
  + <Format.Number value={1234.45} formatStyle="currency" currency="USD" />
  ```
