---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **NavigationMenu**: `NavigationMenu.ViewportPositioner` now places the shared viewport with the positioner: below the
  open trigger in a horizontal menu, beside it in a vertical one. It flips and slides to stay on screen. Add
  `positioning` to `NavigationMenu.Root` to change the placement, gap or anchor (`placement` and `gutter` attributes in
  `@ark-ui/web`).
- **NavigationMenu**: Remove `--viewport-x` and `--viewport-y`. Drop inset, translate and margin rules from the
  viewport and positioner, and set `positioning.gutter` for the gap. `--viewport-width` and `--viewport-height` include
  the viewport's border, so give it `box-sizing: border-box`.

  ```diff
  - [data-navigation-menu-viewport] { margin-top: 15px; translate: var(--viewport-x) 0; }
  + [data-navigation-menu-viewport] { position: absolute; top: 0; left: 0; box-sizing: border-box; }
  + [data-navigation-menu-viewport-positioner] { transition: transform 300ms ease; }
  ```

- **NavigationMenu**: Move `--trigger-x`, `--trigger-y`, `--trigger-width` and `--trigger-height` from the root to the
  indicator.
- **NavigationMenu**: Mark a fresh open with `data-instant` on the indicator, viewport positioner and viewport instead
  of an inline `transition: none`. Add `[data-instant] { transition: none; }`. Content no longer gets `data-motion`; use
  `data-activation-direction`.
- **NavigationMenu**: Rename `isViewportRendered` to `hasViewport` in the API. Add `clearValue()` and `focus()`.
- **NavigationMenu**: Change the `openDelay` and `closeDelay` defaults from 200ms and 300ms to 50ms.
