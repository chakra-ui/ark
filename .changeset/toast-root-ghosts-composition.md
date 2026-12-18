---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
---

- **Toast**: Add `Toast.GhostBefore` and `Toast.GhostAfter`. `Toast.Root` still renders them by default, but no longer
  adds them when you render it with `render` or `asChild`. Place them as the first and last children so hovering between
  stacked toasts keeps the stack open.

  ```diff
    <Toast.Root render={<article />}>
  +   <Toast.GhostBefore />
      <Toast.Title />
  +   <Toast.GhostAfter />
    </Toast.Root>
  ```

- **Toast**: Fix the Vue `render` slot on `Toast.Root`, which rendered nothing.
