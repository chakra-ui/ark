---
'@ark-ui/web': patch
---

- Fix default `display` styles always overriding styles in a cascade layer. Put `ark-ui` first in your `@layer` order,
  e.g. `@layer ark-ui, reset, base;`.
