---
'@ark-ui/solid': minor
---

- Require `solid-js` and `@solidjs/web` `>=2.0.0`, the range `@zag-js/solid` 2.0.0-next.6 asks for. Ark is built and
  tested against Solid 2.0.5.
- **Hotkeys**: Unregister commands in the settled cleanup instead of `onCleanup`, so a list from
  `useHotkeyRegistrations` updates when a component with a hotkey unmounts. Solid 2.0.5 rejected the store update as a
  write in an owned scope.
