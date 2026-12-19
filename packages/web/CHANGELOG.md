# @ark-ui/web

## [6.0.0-next.1] - 2026-12-19

### Changed

- First release of `@ark-ui/web`: Ark UI components as framework-free custom elements, built on `@zag-js/vanilla`.

### Added

- **InfiniteScroll**: Add the `InfiniteScroll` component and the `useInfiniteScroll` hook. Place
  `InfiniteScroll.Sentinel` after the last item of any scroll container, and `onLoadMore` runs as it scrolls into view.
  `InfiniteScroll.Indicator` shows the `loading` or `complete` state. `InfiniteScroll.Root` renders no element.
- **Tooltip**, **Popover**, **HoverCard**, **Menu**: Add a `Viewport` part, and a `value` prop on `Content` that ties it
  to one trigger. Render one `Content` per trigger inside `Viewport` to animate between them when the active trigger
  changes. The viewport sets `data-transitioning` and `data-activation-direction`, and the positioner sets
  `--viewport-width` and `--viewport-height`.

- **Menu**: Add a `value` prop to `Menu.List`. Inside a `Menu.Content` with a `value`, the list picks it up on its own.

- **Tooltip**, **Popover**, **Menu**, **Dialog** (web): Add the `trigger-value` and `default-trigger-value` attributes
  to the root.
- **Slider**: Add the `scale` attribute (`linear` or `log`), and a `disabled` attribute on `ark-slider-thumb`.

- **Accordion**: Add the `hidden-until-found` attribute, so closed items stay searchable with find in page.

- **Tabs**: Give each `ark-tabs-content` its own presence, so the outgoing panel plays its exit animation.

### Fixed

- **ColorPicker**: Add `oklab` and `oklch` to the options `ColorPicker.FormatSelect` renders, and render your own
  children in place of the default options when you pass them.
- **Menu**: Forward `value` on `Menu.ContextTrigger` the same way `Menu.Trigger` does. In web, set it with the `value`
  attribute on `ark-menu-context-trigger`.
- **Combobox**: Add the `popup-type` attribute to `ark-combobox` and `focusable` to `ark-combobox-trigger`, so you can
  put the input inside the content and build a select with search.
- Update Zag.js to 2.0.0-next.7.
  - **DatePicker**: `api.format()` uses the picker's `timeZone` instead of the host's, so it no longer shows the
    previous or next day. Preset triggers are labelled with dates in the picker's `locale` and `timeZone`, such as
    "select March 9, 2025 to March 15, 2025", and the `thisWeek` and `lastWeek` presets follow `startOfWeek`.
  - **DateInput**: Typing in the era segment can switch to another era.
  - **Editable**: In React, clearing the whole input updates the draft, so committing saves the empty text.
  - **Combobox**: In React, `onChange` fires when the first edit after setting the input value from code matches the
    earlier text.
  - **Slider**: The thumb of a read-only slider sets `data-readonly`.
  - **Menu, Listbox, ColorPicker, SignaturePad**: No focus ring after pointer interaction.
