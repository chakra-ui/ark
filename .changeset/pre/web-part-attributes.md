---
'@ark-ui/web': patch
---

- Fix parts ignoring changes to their own attributes. Setting `disabled` or `value` on an element like
  `<ark-toolbar-item>` or `<ark-tabs-trigger>` now updates it, with no need to call `render()` on the root.
