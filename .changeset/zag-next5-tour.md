---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Tour**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onInteractOutside`, `onPointerDownOutside` and
  `onFocusOutside` with `dismissable`, a boolean or a function given the `reason` and `target`. The
  `TourFocusOutsideEvent`, `TourInteractOutsideEvent` and `TourPointerDownOutsideEvent` types are gone; use
  `TourDismissDetails`. In Vue, the matching emits are removed. In Web, the `close-on-escape` and
  `close-on-interact-outside` attributes are replaced by `dismissable`.

  ```diff
  - useTour({ steps, closeOnEscape: false })
  + useTour({ steps, dismissable: false })
  ```

- **Tour**: Remove the `stepId` prop, which never moved the tour. Use `api.start(stepId)` to open at a step. In Web, the
  `step-id` attribute is gone; the `stepId` property still reads and sets the current step.
- **Tour**: `api.next()` and `api.previous()` no longer wrap between the last and first step.
