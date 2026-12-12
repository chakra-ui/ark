---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **SignaturePad**: Remove the `easing`, `start`, `end` and `last` options from `drawing`. Strokes always have round
  ends.
- **SignaturePad**: Add the `invalid` prop. `SignaturePad.Root` also picks up `invalid` from `Field.Root`.
