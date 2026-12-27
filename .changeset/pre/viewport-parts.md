---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Tooltip**, **Popover**, **HoverCard**, **Menu**: Add a `Viewport` part, and a `value` prop on `Content` that ties it
  to one trigger. Render one `Content` per trigger inside `Viewport` to animate between them when the active trigger
  changes. The viewport sets `data-transitioning` and `data-activation-direction`, and the positioner sets
  `--viewport-width` and `--viewport-height`.
- **Menu**: Add a `value` prop to `Menu.List`. Inside a `Menu.Content` with a `value`, the list picks it up on its own.
- **Tooltip**, **Popover**, **Menu**, **Dialog** (web): Add the `trigger-value` and `default-trigger-value` attributes
  to the root.
