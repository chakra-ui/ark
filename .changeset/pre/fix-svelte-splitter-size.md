---
'@ark-ui/svelte': patch
---

- **Splitter**: Fix an unbound `Splitter.Root` turning controlled after its first resize, which broke
  `resizeBehavior: 'preserve-pixel-size'` once the splitter resized more than once.
