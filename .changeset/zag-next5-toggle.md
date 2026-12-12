---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Toggle**: `onPressedChange` receives a details object, `{ pressed }`. Export the `PressedChangeDetails` type
  (`TogglePressedChangeDetails` from the package root).

  ```diff
  - <Toggle.Root onPressedChange={(pressed) => setPressed(pressed)}>
  + <Toggle.Root onPressedChange={(details) => setPressed(details.pressed)}>
  ```

  In Vue, the `pressedChange` event receives the details object; `update:pressed` still receives the boolean.
