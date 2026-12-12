---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Popover**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onEscapeKeyDown`, `onInteractOutside`,
  `onPointerDownOutside`, `onFocusOutside` and `onRequestDismiss` with `dismissable`: a boolean, or a function that gets
  the `reason` and `target` and returns `false` to keep the popover open. In Vue the matching events are removed, and in
  Web the matching DOM events and the `close-on-*` attributes.

  ```diff
  - <Popover.Root closeOnInteractOutside={false}>
  + <Popover.Root dismissable={isDismissedFromInside}>
  ```

- **Popover**: Replace `autoFocus={false}` with `initialFocusEl={false}` and `restoreFocus={false}` with
  `finalFocusEl={false}`. In Web, `auto-focus="false"` becomes `initial-focus="false"`.
- **Popover**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.
- **Popover**: Add `modal="trap-focus"` to trap focus without locking scroll or blocking the page, `parentId`, and the
  `parent-close` reason in `onOpenChange`.
