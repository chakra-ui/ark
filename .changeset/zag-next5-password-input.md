---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **PasswordInput**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).
- **PasswordInput**: Add `capsLock` to the API and `data-capslock` to every part while Caps Lock is on and the input
  has focus.
- **PasswordInput**: Add `reason` to the `onVisibilityChange` details, and hide the password when the form submits or
  the page is hidden.
