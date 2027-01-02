# @ark-ui/web

## [6.0.0-next.2] - 2027-01-02

### Added

- **Format**: Rename the `style` prop of `Format.Number` and `Format.RelativeTime` to `formatStyle`, so it no longer
  clashes with the CSS attribute. On the web, the attribute is `format-style`.
  ```diff
  - <Format.Number value={1234.45} style="currency" currency="USD" />
  + <Format.Number value={1234.45} formatStyle="currency" currency="USD" />
  ```

## [6.0.0-next.1] - 2026-12-27

### Changed

- First release of `@ark-ui/web`: Ark UI components as framework-free custom elements, built on `@zag-js/vanilla`.

### Added

- **DatePicker, DateInput**: Inside `Field.Root` (`ark-field` on web), the field now labels and describes the control,
  including both ends of a range, and passes on `disabled`, `invalid`, `required` and `readOnly`.
- **Highlight**: Add `HighlightFuzzy` and `useHighlightFuzzy` (`<ark-highlight-fuzzy>` on web), which mark the letters a
  fuzzy search matched, like `btn` in `button`. It ships separately from `Highlight`, so `Highlight` stays the same
  size.
- **InfiniteScroll**: Add the `InfiniteScroll` component and the `useInfiniteScroll` hook. Place
  `InfiniteScroll.Sentinel` after the last item of any scroll container, and `onLoadMore` runs as it scrolls into view.
  `InfiniteScroll.Indicator` shows the `loading` or `complete` state. `InfiniteScroll.Root` renders no element.
- **Select, Combobox, Listbox**: Add a `SelectAll` part, an option at the top of the list that selects every enabled
  item, or clears them when all are picked. Arrow keys reach it, it gets `data-state="indeterminate"` when only some
  items are picked, and it's hidden unless the component allows multiple values. In Combobox it selects the items that
  match the input.

- **Select**: Add `Input` and `Empty` parts to search a long list. Filter the collection as people type, set
  `popupType="dialog"`, and `Select.Empty` shows its children when nothing matches.

- **Select (web)**: Add the `popup-type` attribute.
- **Storage**: Add `@ark-ui/<framework>/storage`. Create a value with `createLocalStorage`, `createSessionStorage` or
  `createCookieStorage`, then read and write it with `useStorage`, which updates when it changes on the page or in
  another tab. Web exports the three creators.
- **Toolbar**: Add the Toolbar component, a row of controls that shares one tab stop and moves focus with the arrow
  keys. It has `Root`, `Group`, `Separator`, `Item`, `Link` and `Input` parts, and composes with `Menu` and
  `NumberInput` through `render`. A `ToggleGroup` or `SegmentGroup` placed inside joins its arrow-key navigation. Call
  `focus(value)` to move focus to an item. On web, use `<ark-toolbar>` with `<ark-toolbar-item>`, `<ark-toolbar-group>`,
  `<ark-toolbar-separator>`, `<ark-toolbar-link>` and `<ark-toolbar-input>`.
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
- **Tabs**: Fix the old panel showing alongside the new one for a frame when switching tabs. Vue's `usePresence` now
  passes `immediate` to the machine, and web tab content hides its old panel in the same frame.
- **Tooltip**: Fix a controlled tooltip opening without asking when the pointer moves onto it right after another
  tooltip closed. It now calls `onOpenChange` and waits for `open` to change, so it can refuse the open.
- **Combobox**: Add the `popup-type` attribute to `ark-combobox` and `focusable` to `ark-combobox-trigger`, so you can
  put the input inside the content and build a select with search.
- Fix parts ignoring changes to their own attributes. Setting `disabled` or `value` on an element like
  `<ark-toolbar-item>` or `<ark-tabs-trigger>` now updates it, with no need to call `render()` on the root.
- **Tabs**: Add the `preview-on-hover` attribute. An empty `value` attribute now means no tab is selected, so a
  `deselectable` tab list can be controlled.
- **Toast**: Add a read-only `toast` property to `<ark-toast>` that returns the toast's options, including `meta`.
  `<ark-toaster>` now fires `toastchange` when a toast is added or created again with the same `id`, so custom content
  can be filled from `meta`.
- Update Zag.js to 2.0.0-next.9.
  - **DatePicker**: `api.format()` uses the picker's `timeZone` instead of the host's, so it no longer shows the
    previous or next day. Preset triggers are labelled with dates in the picker's `locale` and `timeZone`, such as
    "select March 9, 2025 to March 15, 2025", and the `thisWeek` and `lastWeek` presets follow `startOfWeek`.
  - **DateInput**: Typing in the era segment can switch to another era.
  - **Editable**: In React, clearing the whole input updates the draft, so committing saves the empty text.
  - **Combobox**: In React, `onChange` fires when the first edit after setting the input value from code matches the
    earlier text.
  - **Slider**: The thumb of a read-only slider sets `data-readonly`.
  - **Menu, Listbox, ColorPicker, SignaturePad**: No focus ring after pointer interaction.
  - **Menu, Select, Combobox, Autocomplete**: Add `highlightOnHover`. Set it to `false` so `data-highlighted` only
    follows the keyboard.
  - **Menu, Select, Listbox**: Add `virtualFocus`. Set it to `false` to move focus to the highlighted item.
  - **Select, Combobox, DatePicker, ColorPicker**: Add `modal` to block outside clicks and lock page scroll while open.
  - **Dialog, Popover**: Add `disabled` to the triggers. A trigger with `aria-disabled` or `data-disabled` no longer
    opens the popup.
  - **Dialog, Drawer, Popover, Menu, Select, Combobox, Autocomplete, DatePicker, ColorPicker**: Android's Back closes
    the popup. Pass `dismissable={false}` to let it navigate instead.
  - **PasswordInput**: The visibility trigger keeps the name "Show password" and reports its state with `aria-pressed`.
  - **PasswordInput**: The visibility trigger no longer focuses the input, and browsers treat an input that starts
    visible as a password field.
  - **Toggle**: Pass `"mixed"` to `pressed` or `defaultPressed` for a mixed state, which sets `data-mixed`.
  - **Tour**: Replace a tooltip step's `offset` with `positioning`.
  - **Tooltip**: Fix a tooltip reopening after a popup returns focus to its trigger, and staying open after its trigger
    is removed.
  - **Tabs, Menu, NavigationMenu, ToggleGroup, SegmentGroup, TagsInput, Toolbar**: Fix the arrow keys landing on hidden
    items.
  - **Select, Listbox, Menu, TreeView**: Fix Space selecting an item in the middle of a typeahead search, and not
    selecting the item it found once the search ends.
  - **NavigationMenu**: Clicking a link in the content returns focus to the trigger.
  - **FileUpload**: Fix `accept` ignoring `application/*` and `font/*` in a list, and rejecting every file for `*/*`.
  - **Carousel, ScrollArea, Splitter**: Fix the wheel, scroll progress and resize cursor in RTL.
  - **Drawer**: Fix stacked drawers finishing their resize late when the drawer in front closes.
