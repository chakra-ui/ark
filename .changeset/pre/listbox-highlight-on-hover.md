---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
---

- **Listbox**: Move `highlightOnHover` from `Listbox.Item` to `Listbox.Root` and turn it on by default. Set it to
  `false` to keep hover from moving the highlight.

  ```diff
  - <Listbox.Root collection={collection}>
  -   <Listbox.Item item={item} highlightOnHover>
  + <Listbox.Root collection={collection}>
  +   <Listbox.Item item={item}>
  ```
