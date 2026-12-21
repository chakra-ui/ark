---
'@ark-ui/web': patch
---

- **Toast**: Add a read-only `toast` property to `<ark-toast>` that returns the toast's options, including `meta`.
  `<ark-toaster>` now fires `toastchange` when a toast is added or created again with the same `id`, so custom content
  can be filled from `meta`.
