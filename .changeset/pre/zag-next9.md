---
'@ark-ui/react': patch
'@ark-ui/solid': patch
'@ark-ui/svelte': patch
'@ark-ui/vue': patch
'@ark-ui/web': patch
---

Update Zag.js to 2.0.0-next.9.

- **DatePicker**: `api.format()` uses the picker's `timeZone` instead of the host's, so it no longer shows the previous
  or next day. Preset triggers are labelled with dates in the picker's `locale` and `timeZone`, such as "select March 9,
  2025 to March 15, 2025", and the `thisWeek` and `lastWeek` presets follow `startOfWeek`.
- **DateInput**: Typing in the era segment can switch to another era.
- **Editable**: In React, clearing the whole input updates the draft, so committing saves the empty text.
- **Combobox**: In React, `onChange` fires when the first edit after setting the input value from code matches the
  earlier text.
- **Slider**: The thumb of a read-only slider sets `data-readonly`.
- **Menu, Listbox, ColorPicker, SignaturePad**: No focus ring after pointer interaction.
- **Menu, Select, Combobox, Autocomplete**: Add `highlightOnHover`. Set it to `false` so `data-highlighted` only follows
  the keyboard.
- **Menu, Select, Listbox**: Add `virtualFocus`. Set it to `false` to move focus to the highlighted item.
- **Select, Combobox, DatePicker, ColorPicker**: Add `modal` to block outside clicks and lock page scroll while open.
- **Dialog, Popover**: Add `disabled` to the triggers. A trigger with `aria-disabled` or `data-disabled` no longer opens
  the popup.
- **Dialog, Drawer, Popover, Menu, Select, Combobox, Autocomplete, DatePicker, ColorPicker**: Android's Back closes the
  popup. Pass `dismissable={false}` to let it navigate instead.
- **PasswordInput**: The visibility trigger keeps the name "Show password" and reports its state with `aria-pressed`.
- **PasswordInput**: The visibility trigger no longer focuses the input, and browsers treat an input that starts visible
  as a password field.
- **Toggle**: Pass `"mixed"` to `pressed` or `defaultPressed` for a mixed state, which sets `data-mixed`.
- **Tour**: Replace a tooltip step's `offset` with `positioning`.
- **Tooltip**: Fix a tooltip reopening after a popup returns focus to its trigger, and staying open after its trigger is
  removed.
- **Tabs, Menu, NavigationMenu, ToggleGroup, SegmentGroup, TagsInput, Toolbar**: Fix the arrow keys landing on hidden
  items.
- **Select, Listbox, Menu, TreeView**: Fix Space selecting an item in the middle of a typeahead search, and not
  selecting the item it found once the search ends.
- **NavigationMenu**: Clicking a link in the content returns focus to the trigger.
- **FileUpload**: Fix `accept` ignoring `application/*` and `font/*` in a list, and rejecting every file for `*/*`.
- **Carousel, ScrollArea, Splitter**: Fix the wheel, scroll progress and resize cursor in RTL.
- **Drawer**: Fix stacked drawers finishing their resize late when the drawer in front closes.
