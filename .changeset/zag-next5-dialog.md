---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Dialog**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onEscapeKeyDown`, `onInteractOutside`,
  `onPointerDownOutside`, `onFocusOutside` and `onRequestDismiss` with `dismissable`: a boolean, or a function that gets
  the `reason` and `target` and returns `false` to keep the dialog open. In Vue the `escapeKeyDown`, `interactOutside`,
  `pointerDownOutside`, `focusOutside` and `requestDismiss` events are removed, and in Web the matching DOM events and
  the `close-on-*` attributes.

  ```diff
  - <Dialog.Root closeOnInteractOutside={false} onEscapeKeyDown={(event) => dirty && event.preventDefault()}>
  + <Dialog.Root dismissable={(details) => !dirty && details.reason === 'escape-key'}>
  ```

- **Dialog**: Replace `trapFocus` and `preventScroll` with `modal`. `modal="trap-focus"` traps focus without locking
  scroll or blocking the page.
- **Dialog**: Remove `restoreFocus`. Use `finalFocusEl={false}` to leave focus where it is.
- **Dialog**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.
- **Dialog**: A modal dialog focuses its content when `initialFocusEl` returns `false`, and the page outside it is made
  `inert` instead of `aria-hidden`.
- **Dialog**: Add `parentId` to name the popup the dialog belongs to, and the `parent-close` reason in `onOpenChange`
  when that popup closes it.
