---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Toast**: Replace `src` in the `onStatusChange` details with `reason`: `timeout`, `close-trigger`, `escape-key`,
  `swipe`, `action` or `script`.
- **Toast**: Each toast is a `group` instead of a `status`, and the group no longer has `aria-live`. Toasts are
  announced through shared live regions. Add `announce` to set how urgently a toast is read, `polite` or `assertive`.
- **Toast**: `action.onClick` receives the click event; call `event.preventDefault()` to keep the toast open.
