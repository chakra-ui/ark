---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **HoverCard**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`: a boolean,
  or a function that gets the `reason` and `target` and returns `false` to keep the card open. In Vue the matching
  events are removed, and in Web the matching DOM events.
- **HoverCard**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.
- **HoverCard**: Add `data-align` next to `data-side`, and `align` to the part states that have `side`.
