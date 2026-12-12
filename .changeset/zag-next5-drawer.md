---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Drawer**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onEscapeKeyDown`, `onInteractOutside`,
  `onPointerDownOutside`, `onFocusOutside` and `onRequestDismiss` with `dismissable`: a boolean, or a function that gets
  the `reason` (including `swipe`) and `target` and returns `false` to keep the drawer open. In Vue the matching events
  are removed, and in Web the matching DOM events and the `close-on-*` attributes.

  ```diff
  - <Drawer.Root closeOnInteractOutside={false}>
  + <Drawer.Root dismissable={isDismissedFromInside}>
  ```

- **Drawer**: Replace `trapFocus` and `preventScroll` with `modal`. `modal="trap-focus"` traps focus without locking
  scroll or blocking the page. In Web, the `trap-focus`, `prevent-scroll` and `restore-focus` attributes are removed.
- **Drawer**: Remove `restoreFocus`. Use `finalFocusEl={false}` to leave focus where it is.
- **Drawer**: A modal drawer focuses its content when `initialFocusEl` returns `false`, and a non-modal drawer stays
  open on an outside click by default.
- **Drawer**: Add `parentId`, `persistentElements`, `translations.grabber`, keyboard support on the grabber with several
  snap points, `reason` in the `onSnapPointChange` details, and the `DismissDetails` type.
