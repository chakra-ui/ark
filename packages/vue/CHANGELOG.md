# @ark-ui/vue

## [6.0.0-next.2] - 2027-01-02

### Added

- **Format**: Rename the `style` prop of `Format.Number` and `Format.RelativeTime` to `formatStyle`, so it no longer
  clashes with the CSS attribute. On the web, the attribute is `format-style`.
  ```diff
  - <Format.Number value={1234.45} style="currency" currency="USD" />
  + <Format.Number value={1234.45} formatStyle="currency" currency="USD" />
  ```

### Fixed

- **Format**
  - Fix `Format.RelativeTime` throwing when it gets a style. Use `format-style`.
  - Add the missing options to `Format.Number`, such as `format-style`, `currency` and `maximum-fraction-digits`.

## [6.0.0-next.1] - 2026-12-27

### Changed

- **Field** and **Fieldset**: Built on the `@zag-js/field` and `@zag-js/fieldset` machines. Fields now validate natively
  and with `validate`, show results by `validationMode`, accept server `errors`, and track `touched`, `dirty` and
  `filled`. `Field.ErrorText` takes `match` to show only for one native failure.

- **Field**: Replaced `Field.RequiredIndicator` with `Field.Indicator`, whose `type` is `required`, `invalid`, `valid`
  or `validating`. Use `<Field.Indicator type="required">*</Field.Indicator>`.

- **Field**: Renamed the `input`, `textarea`, `select` and `requiredIndicator` parts to `control` and `indicator`
  (`data-field-control`, `data-field-indicator`), and changed generated ids to `{id}:label` and `{id}:control`. Error
  text stays mounted and hidden while the field is valid, and `Field.Root` no longer sets `role="group"`.
- Render indicator and control parts that sit inside a `button` or `label` as `span` instead of `div`. A `div` inside a
  `button` or `label` is invalid HTML, since both only accept phrasing content. The parts now render `span`, matching
  Base UI:
  - `Accordion.ItemIndicator`, `Collapsible.Indicator`, `Popover.Indicator`, `Toggle.Indicator`
  - `Select.Indicator`, `Select.ItemIndicator`, `Combobox.ItemIndicator`, `Listbox.ItemIndicator`
  - `Menu.Indicator`, `Menu.ItemIndicator`, `NavigationMenu.ItemIndicator`
  - `Checkbox.Control`, `Checkbox.Indicator`, `RadioGroup.ItemControl`, `SegmentGroup.ItemControl`
  - `Clipboard.Indicator`, `Steps.Indicator`, `Splitter.ResizeTriggerIndicator`
  - `Avatar.Root`, `Avatar.RootProvider`, `Tabs.Indicator`, `NumberInput.Scrubber` A `span` is `display: inline` by
    default, so styles that relied on these parts being block-level need an explicit `display` (`block`, `flex` or
    `inline-flex`). In React, refs to these parts are now typed `HTMLSpanElement`.
- **Listbox**: Move `highlightOnHover` from `Listbox.Item` to `Listbox.Root` and turn it on by default. Set it to
  `false` to keep hover from moving the highlight.
  ```diff
  - <Listbox.Root collection={collection}>
  -   <Listbox.Item item={item} highlightOnHover>
  + <Listbox.Root collection={collection}>
  +   <Listbox.Item item={item}>
  ```
- Render the same element for every part across frameworks.
  - `AngleSlider.Marker` renders `span` instead of `div` in React, Solid and Vue, matching `Slider.Marker`.
  - `AngleSlider.ValueText` renders `span` instead of `div` in React and Solid, matching every other `ValueText`.
  - `Listbox.ItemText` renders `span` instead of `div` in React, Solid and Vue, matching `Select.ItemText` and
    `Combobox.ItemText`.
  - `Popover.Title` renders `h2` instead of `div` in React, Solid and Vue, matching Svelte and `Dialog.Title`, so screen
    reader users can reach it with heading navigation. Without a CSS reset it picks up the browser's default heading
    margins and font size. Use `render` for a different heading level. Styles that relied on the `span` parts being
    block-level need an explicit `display`.
- **Toast**: Add `Toast.GhostBefore` and `Toast.GhostAfter`. `Toast.Root` still renders them by default, but no longer
  adds them when you render it with `render` or `asChild`. Place them as the first and last children so hovering between
  stacked toasts keeps the stack open.

  ```diff
    <Toast.Root render={<article />}>
  +   <Toast.GhostBefore />
      <Toast.Title />
  +   <Toast.GhostAfter />
    </Toast.Root>
  ```

- **Toast**: Fix the Vue `render` slot on `Toast.Root`, which rendered nothing.
- Export the missing `RootEmits` types for AngleSlider, Drawer, FloatingPanel, JsonTreeView, PasswordInput,
  SignaturePad, Steps and TreeView. AngleSlider's namespace now uses the short type names like the other frameworks, so
  `AngleSlider.AngleSliderRootProps` becomes `AngleSlider.RootProps`.
- Update to zag `2.0.0-next.4`.
  - **Steps:** define steps with `items` and address them by `value` instead of `index`. `count`, `step`, `defaultStep`,
    `isStepValid`, `isStepSkippable`, `onStepChange`, `onStepComplete` and `onStepInvalid` are replaced by `items`,
    `value`, `defaultValue`, `invalid`/`optional` on each item, `onValueChange`, `onComplete` and `onNavigationBlocked`.
    Add `Steps.SkipTrigger`, `completedValues` and `translations`. `Steps.ChangeDetails` and `Steps.InvalidDetails`
    become `Steps.ValueChangeDetails` and `Steps.NavigationBlockedDetails`.
  - **NumberInput:** the value is a `number`, with `null` for an empty input. `valueAsNumber` is removed; read `value`.
    `allowOverflow` and `clampValueOnBlur` are replaced by `allowOutOfRange`. The input is a text field instead of a
    spinbutton.
  - **PinInput:** remove `blurOnComplete` and `selectOnFocus`; blur in `onValueComplete` instead. Rename `sanitizeValue`
    to `normalizeValue`.
  - **Accordion:** remove `loopFocus`; triggers are reached with `Tab`. `collapsible` defaults to `true`.
  - **Combobox:** replace `disableLayer` with `inline`.
  - **Menu:** replace `composite` with `popupType`.
  - **Slider:** replace the `aria-label` and `aria-labelledby` arrays with `getAriaLabel` and `getAriaLabelledBy`.
  - **Toc:** `multiple` defaults to `false`.
  - **Tour:** the `"prev"` action is now `"previous"`.
  - Part state types keep their names but now describe zag's root state, which absorbed the per-part states:
    `CollapsibleTriggerState`, `EditableAreaState`/`InputState`/`LabelState`/`PreviewState`, `DateInputControlState`,
    `PasswordInputInputState`/`VisibilityTriggerState`, `PinInputLabelState` and `RatingGroupControlState`.
  - Context and hook APIs spell out "previous": `getPreviousTriggerProps()`, `goToPreviousPage()`,
    `translations.previousTriggerLabel`, `goToPreviousStep()`, `hasPreviousStep`, `selectPrevious()` and
    `scrollPrevious()`. Part names such as `Pagination.PrevTrigger` are unchanged.
  - `StepChangeDetails` and `StepInvalidDetails` are replaced by `StepsValueChangeDetails` and
    `StepsNavigationBlockedDetails`, alongside `StepsCompleteDetails`, `StepsCompletedChangeDetails` and
    `StepsStepItem`.
  - Overlays no longer get a `z-index` from zag. Set it on the positioner with `--layer-index`, e.g.
    `z-index: calc(1400 + var(--layer-index))`.
  - New props: `hiddenUntilFound` on Accordion and Collapsible, `maxGranularity` on DateInput, `disabled` on Splitter
    and `Slider.Thumb`, `locale` on ColorPicker, and `collection`, `scrollToIndexFn`, `autoHighlight`, `initialFocusEl`
    and `finalFocusEl` on Menu.
  - **Toggle:** the hook takes an optional `id`.
  - **Vue:** Steps uses `v-model` for the current step value instead of `v-model:step`. NumberInput's `v-model` is a
    `number | null`.
  - **Svelte:** Steps binds `value` instead of `step`.
- **Carousel**: Replace `onAutoplayStatusChange` with `onPlayingChange({ playing, reason })`, and the
  `AutoplayStatusDetails` type with `PlayingChangeDetails`. Autoplay page turns come through `onPageChange` with
  `reason: "autoplay"`.

  ```diff
  - <Carousel.Root onAutoplayStatusChange={(details) => setPlaying(details.isPlaying)}>
  + <Carousel.Root onPlayingChange={(details) => setPlaying(details.playing)}>
  ```

- **Carousel**: Add `playing` and `defaultPlaying` to control autoplay (`v-model:playing` in Vue, `bind:playing` in
  Svelte). Changing `autoPlay` after mount no longer starts or stops autoplay; use `playing`.

- **Carousel**: Rename `Carousel.ItemGroup` to `Carousel.Viewport` (`data-carousel-viewport`, `ark-carousel-viewport` in
  `@ark-ui/web`). The `carousel-viewport` codemod renames it.

- **Carousel**: Remove `itemSpacing`. Set `padding` and `scroll-padding` on `Carousel.Viewport` in CSS instead.

- **Carousel**: Autoplay pauses while a mouse or pen is over the carousel and while the tab is hidden. Turn off the
  hover pause with `autoPlay={{ pauseOnHover: false }}`. `autoPlay.delay` is optional.

- **Carousel**: Add `reason` to the `onPageChange` details: `trigger-click`, `indicator-click`, `keyboard`, `drag`,
  `scroll`, `autoplay` or `script`.
- **Collection**: `createListCollection`, `createGridCollection`, `createPageListCollection` and `createTreeCollection`
  now call Zag's collection factories. The `ListCollection`, `GridCollection`, `PageListCollection` and `TreeCollection`
  exports stay types only.

- **Collection**: Replace `collection.search(key, { state, currentValue, timeout })` with
  `collection.findByText(query, { activeValue })`, a plain lookup with no typeahead timer.

  ```diff
  - collection.search(event.key, { state, currentValue: highlightedValue })
  + collection.findByText(query, { activeValue: highlightedValue })
  ```

- **Collection**: Remove `ListCollection.navigate()`. Use `createListNavigation(collection, { before, after })` from
  `@zag-js/collection`.

- **Collection**: `GridCollection.getNextRowValue` and `getPreviousRowValue` return `null` at the edge instead of the
  same value, and `columnCount` is read-only. Create a new collection to change the column count.

- **Collection**: Treat the array from `getVisibleNodes()` as read-only. It is shared between calls.

- **Collection**: Add `findByPrefix`, `getEnabledValues`, and the select-all and tree checked-state helpers from Zag.

- **Collection**: Fix `moveBefore` and `moveAfter` corrupting the list when a moved value isn't in the collection, and
  `useListSelection`'s `canSelect` allowing disabled items.
- **ColorPicker**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`, a
  boolean or a function given the `reason` and `target`. The `ColorPickerFocusOutsideEvent`,
  `ColorPickerInteractOutsideEvent` and `ColorPickerPointerDownOutsideEvent` types are gone; use
  `ColorPickerDismissDetails`. In Vue, the matching emits are removed.

- **ColorPicker**: Remove `openAutoFocus`. Use `initialFocusEl` instead.

  ```diff
  - <ColorPicker.Root openAutoFocus={false}>
  + <ColorPicker.Root initialFocusEl={false}>
  ```

- **ColorPicker**: Add `gamut`, `translations`, `parentId`, `persistentElements`, and `finalFocusEl` props, and `label`
  on `ColorPicker.SwatchTrigger`.
- **Combobox**: Replace `inputBehavior` with `autoHighlight`.

  ```diff
  - <Combobox.Root inputBehavior="autohighlight">
  + <Combobox.Root autoHighlight>
  ```

- **Combobox**: Remove inline completion (`inputBehavior="autocomplete"`) and `alwaysSubmitOnEnter`. Zag moved them to
  its new autocomplete machine, which Ark doesn't ship yet. The inline autocomplete example is removed.

- **Combobox**: Add `Combobox.HiddenInput`. Render it to submit the value with a form. The form now gets the item's
  value instead of its label, `name`, `form` and `required` move to the hidden input, and with `multiple` it submits one
  entry per selected value.

  ```diff
    <Combobox.Control>
      <Combobox.Input />
  +   <Combobox.HiddenInput />
    </Combobox.Control>
  ```

- **Combobox**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`, a boolean
  or a function given the `reason` and `target`. Return `false` to keep the list open. The `FocusOutsideEvent`,
  `InteractOutsideEvent` and `PointerDownOutsideEvent` types are removed; use `DismissDetails`. In Vue, the
  `focusOutside`, `interactOutside` and `pointerDownOutside` events are removed.

  ```diff
  - <Combobox.Root onInteractOutside={(event) => event.preventDefault()}>
  + <Combobox.Root dismissable={({ reason }) => !['interact-outside', 'focus-outside'].includes(reason)}>
  ```

- **Combobox**: Emptying the input now clears a single selection. `Escape` brings it back while the list is open.

- **Combobox**: Add `maxSelected`, `onCreate` and `pageSize` props.

- **Combobox**: Pass the surrounding `Field` to the combobox, so the input's `aria-labelledby` and `aria-describedby`
  come from the field.
- **DateInput**: Rename `isDateUnavailable` to `unavailable`. It takes a date, a `{ start, end }` span,
  `{ weekday: [0, 6] }`, a function, or a list of these.

  ```diff
  - <DateInput.Root isDateUnavailable={isWeekend}>
  + <DateInput.Root unavailable={isWeekend}>
  ```

- **DateInput**: Default `timeZone` to the browser's time zone instead of `"UTC"`. Pass `timeZone="UTC"` for the old
  behavior.

- **DateInput**: Submit a range's dates under `name`, instead of `name[0]` and `name[1]`. `DateInput.HiddenInput` now
  renders a visually hidden text input instead of `type="hidden"`.
- **DatePicker**: Rename `isDateUnavailable` to `unavailable`. It takes a date, a `{ start, end }` span,
  `{ weekday: [0, 6] }`, a function, or a list of these.

  ```diff
  - <DatePicker.Root isDateUnavailable={isWeekend}>
  + <DatePicker.Root unavailable={isWeekend}>
  ```

- **DatePicker**: Rename `outsideDaySelectable` to `allowOutsideDaySelection`.

- **DatePicker**: Default `timeZone` to the browser's time zone instead of `"UTC"`. Pass `timeZone="UTC"` for the old
  behavior.

- **DatePicker**: Days blocked by `unavailable` get only `data-unavailable`, and days outside `min`/`max` get only
  `data-disabled`. A range can no longer span an unavailable date unless `allowUnavailableInRange` is set.

- **DatePicker**: `data-range-start`, `data-range-end` and `data-in-range` follow the hover preview while it shows.
  `data-hover-range-start` and `data-hover-range-end` are removed; use `data-in-hover-range` to style the preview.

- **DatePicker**: Add `allowUnavailableInRange`, `initialFocusEl`, `finalFocusEl`, `parentId`, and `persistentElements`
  props.
- **Dialog**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onEscapeKeyDown`, `onInteractOutside`,
  `onPointerDownOutside`, `onFocusOutside` and `onRequestDismiss` with `dismissable`: a boolean, or a function that gets
  the `reason` and `target` and returns `false` to keep the dialog open. In Vue the `escapeKeyDown`, `interactOutside`,
  `pointerDownOutside`, `focusOutside` and `requestDismiss` events are removed.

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
- **Drawer**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onEscapeKeyDown`, `onInteractOutside`,
  `onPointerDownOutside`, `onFocusOutside` and `onRequestDismiss` with `dismissable`: a boolean, or a function that gets
  the `reason` (including `swipe`) and `target` and returns `false` to keep the drawer open. In Vue the matching events
  are removed.

  ```diff
  - <Drawer.Root closeOnInteractOutside={false}>
  + <Drawer.Root dismissable={isDismissedFromInside}>
  ```

- **Drawer**: Replace `trapFocus` and `preventScroll` with `modal`. `modal="trap-focus"` traps focus without locking
  scroll or blocking the page.

- **Drawer**: Remove `restoreFocus`. Use `finalFocusEl={false}` to leave focus where it is.

- **Drawer**: A modal drawer focuses its content when `initialFocusEl` returns `false`, and a non-modal drawer stays
  open on an outside click by default.

- **Drawer**: Add `parentId`, `persistentElements`, `translations.grabber`, keyboard support on the grabber with several
  snap points, `reason` in the `onSnapPointChange` details, and the `DismissDetails` type.
- **Editable**: Keep the text in your own state. `getValueText` fills the input when editing starts, and `onCommit`
  hands you the new text. `value`, `defaultValue`, `onValueChange`, `onValueCommit` and `onValueRevert` are removed, and
  `onCancel` replaces `onValueRevert`. `onCommit` no longer fires when the text didn't change.

  ```diff
  - <Editable.Root defaultValue="Hello" onValueCommit={(e) => save(e.value)}>
  + <Editable.Root getValueText={() => title} onCommit={(e) => setTitle(e.text)}>
  ```

- **Editable**: `Editable.Root` and `Editable.RootProvider` no longer render an element. Wrap the parts in your own
  element.

- **Editable**: Remove `Label`, `Area`, `Control`, `EditTrigger`, `SubmitTrigger` and `CancelTrigger`, with their part
  state types (`AreaState`, `InputState`, `LabelState`, `PreviewState`). Render your own buttons that call `edit()`,
  `commit()` and `cancel()` from `Editable.Context`, and call `preventDefault()` in `onInteractOutside` when the target
  is one of them. Name the input with `aria-label` or `Field.Label`.

- **Editable**: `Editable.Preview` no longer renders the text. Render it, with your own fallback, as its children, and
  set `placeholder` on `Editable.Input`.

- **Editable**: Replace `edit`, `defaultEdit` and `onEditChange` with `editingValue`, `defaultEditingValue` and
  `onEditingValueChange`. A single field uses `""` while editing and `null` otherwise. In Vue, `v-model:edit` becomes
  `v-model:editingValue`; in Svelte, `bind:edit` becomes `bind:editingValue`.

- **Editable**: Remove `placeholder`, `submitMode`, `selectOnFocus`, `autoResize`, `maxLength`, `name`, `form`,
  `readOnly`, `required`, `invalid` and `translations`. Use `canEdit` for read-only items, and set `maxLength`,
  `aria-required` and `aria-invalid` on the input. Inside `Field`, the input still gets `aria-invalid`, `aria-required`
  and `aria-describedby`, and a read-only field stops editing.

- **Editable**: `activationMode` defaults to `"click"`, `"none"` is now `"manual"`, and `"focus"` is removed. Enter,
  Space and F2 on the focused preview start editing.

- **Editable**: Replace `onPointerDownOutside` and `onFocusOutside` with `onInteractOutside`. Its details hold `type`,
  `target` and `focusable` directly.

- **Editable**: Add `canEdit` and `validate`. Rename the exported `EditChangeDetails` and `ValueChangeDetails` types to
  `EditingValueChangeDetails`, `CommitDetails` and `CancelDetails`, and `InteractOutsideEvent` to
  `InteractOutsideDetails`.
- **FileUpload**: Rename `ItemDeleteTrigger` to `ItemRemoveTrigger` and `api.deleteFile` to `api.removeFile`. The part
  attribute is now `data-file-upload-item-remove-trigger`.

  ```diff
  - <FileUpload.ItemDeleteTrigger />
  + <FileUpload.ItemRemoveTrigger />
  ```

- **FileUpload**: Add `multiple` to choose more than one file. `maxFiles` now only caps the list and defaults to
  `Infinity`. Without `multiple`, a new file replaces the current one.

  ```diff
  - <FileUpload.Root maxFiles={5}>
  + <FileUpload.Root multiple maxFiles={5}>
  ```

- **FileUpload**: When more files arrive than fit, keep the first valid ones and reject only the rest with
  `TOO_MANY_FILES`.

- **FileUpload**: `onFileAccept` gets only the files just accepted, `onFileReject` fires only for new rejections, and
  the new `onFileRemove` fires for files that leave the list. All callbacks get a `reason`.

- **FileUpload**: Replace `preventDocumentDrop` with `pageDropBehavior` (`"prevent"`, `"accept"` or `"allow"`).

  ```diff
  - <FileUpload.Root preventDocumentDrop={false}>
  + <FileUpload.Root pageDropBehavior="allow">
  ```

- **FileUpload**: Add `TRANSFORM_FAILED` to `FileUploadFileError`, so a `Record<FileUploadFileError, string>` needs it.

- **FileUpload**: Add the `form` prop, and export the `FileUploadFileRemoveDetails` and `FileUploadPageDropBehavior`
  types.
- **FloatingPanel**: Remove `getAnchorPosition`. Pass the function to `defaultPosition` instead; it runs on each open,
  gets the panel's `size`, and can return `undefined` to center the panel. The `FloatingPanelAnchorPositionDetails` type
  is now `FloatingPanelOpenPositionDetails`.

  ```diff
  - <FloatingPanel.Root getAnchorPosition={({ triggerRect }) => ({ x, y })}>
  + <FloatingPanel.Root defaultPosition={({ triggerRect }) => ({ x, y })}>
  ```

- **FloatingPanel**: Remove `restoreFocus`. Use `finalFocusEl={false}` instead.

- **FloatingPanel**: Rename the `FloatingPanelHandlePosition` type to `FloatingPanelHandlePlacement`.
- **HoverCard**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`: a boolean,
  or a function that gets the `reason` and `target` and returns `false` to keep the card open. In Vue the matching
  events are removed.

- **HoverCard**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.

- **HoverCard**: Add `data-align` next to `data-side`, and `align` to the part states that have `side`.
- **ImageCropper**: Rename `initialCrop` to `defaultCrop`.

  ```diff
  - <ImageCropper.Root initialCrop={{ x: 50, y: 30, width: 200, height: 120 }}>
  + <ImageCropper.Root defaultCrop={{ x: 50, y: 30, width: 200, height: 120 }}>
  ```

- **ImageCropper**: Rename the `ImageCropperHandlePosition` type to `ImageCropperHandlePlacement`.

- **ImageCropper**: `getCropData()` measures in the flipped, then rotated image, and its `rotate` is now `rotation`.
- **Listbox**: Remove `focused` from the item state. Use `highlighted`, which is set while the list has any focus, or
  `focusVisible` for keyboard focus.

  ```diff
  - const { focused } = useListboxItemContext()
  + const { highlighted } = useListboxItemContext()
  ```

- **Listbox**: Add `pageSize` to move the highlight with Page Up and Page Down (default `10`).

- **Listbox**: Add `reason` to the `onValueChange` details (`item-select`, `select-all`, `keyboard`, `escape-key`,
  `script`) and the `onHighlightChange` details (`pointer`, `keyboard`, `typeahead`, `script`).

- **Listbox**: Show `data-highlighted` while the list has any focus, including after a click, and add
  `data-focus-visible` to the highlighted item during keyboard focus.

- **Listbox**: `selectAll()` and `Ctrl/Cmd+A` skip disabled items. A disabled listbox leaves the tab order and gets
  `data-disabled` and `aria-disabled`.
- **Marquee**: Rename `paused`, `defaultPaused` and `onPauseChange` to `playing`, `defaultPlaying` and
  `onPlayingChange`, with the value flipped. In Vue, `v-model:paused` becomes `v-model:playing`; in Svelte,
  `bind:paused` becomes `bind:playing`.

  ```diff
  - <Marquee.Root paused={paused} onPauseChange={(e) => setPaused(e.paused)}>
  + <Marquee.Root playing={playing} onPlayingChange={(e) => setPlaying(e.playing)}>
  ```

- **Marquee**: Rename `api.resume()` to `api.play()`, `api.togglePause()` to `api.togglePlaying()`, and the
  `PauseStatusDetails` type to `PlayingChangeDetails`.

- **Marquee**: A hover or focus hold from `pauseOnInteraction` no longer changes `playing` or fires the callback. The
  root has `data-playing` while playing, and the content gets `data-paused` whenever the motion is stopped.
- **Menu**: Replace `onEscapeKeyDown`, `onInteractOutside`, `onPointerDownOutside`, `onFocusOutside` and
  `onRequestDismiss` with `dismissable`: a boolean, or a function that gets the `reason` and `target` and returns
  `false` to keep the menu open. In Vue the matching events are removed.

- **Menu**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.

- **Menu**: Render the items inside `Menu.List`, which is what scrolls, so a filter input, header or footer stays in
  place.

  ```diff
    <Menu.Content>
  -   <Menu.Item value="edit">Edit</Menu.Item>
  +   <Menu.List>
  +     <Menu.Item value="edit">Edit</Menu.Item>
  +   </Menu.List>
    </Menu.Content>
  ```

- **Menu**: Add `modal` to block outside pointers and lock scroll while a root menu is open, plus `parentId`,
  `persistentElements` and `pageSize` for Page Up and Page Down.

- **Menu**: Allow `false` for `initialFocusEl` and `finalFocusEl` to leave focus where it is.
- **NavigationMenu**: `NavigationMenu.ViewportPositioner` now places the shared viewport with the positioner: below the
  open trigger in a horizontal menu, beside it in a vertical one. It flips and slides to stay on screen. Add
  `positioning` to `NavigationMenu.Root` to change the placement, gap or anchor.

- **NavigationMenu**: Remove `--viewport-x` and `--viewport-y`. Drop inset, translate and margin rules from the viewport
  and positioner, and set `positioning.gutter` for the gap. `--viewport-width` and `--viewport-height` include the
  viewport's border, so give it `box-sizing: border-box`.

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
- **NumberInput**: Write `onValueInvalid` reasons in kebab-case: `range-underflow` and `range-overflow`.

  ```diff
  - if (details.reason === 'rangeOverflow') {}
  + if (details.reason === 'range-overflow') {}
  ```

- **NumberInput**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).

- **NumberInput**: Add `data-readonly` to the root, label, control and input, and the `input-paste` and `form-reset`
  change reasons.
- **PinInput**: Rename `type` to `validationType`.

- **PinInput**: Remove the `placeholder` prop. Inputs no longer show `○` by default; set `placeholder` on each
  `PinInput.Input`.

  ```diff
  - <PinInput.Root placeholder="*">
  -   <PinInput.Input index={0} />
  + <PinInput.Root>
  +   <PinInput.Input index={0} placeholder="*" />
  ```

- **PinInput**: Remove `setValueAtIndex` from the API. Pass the full value to `setValue`.

- **PinInput**: Add `inputMode` to choose the touch keyboard. Inside `Field.Root`, the field's helper and error text now
  describe the inputs.

- **PinInput**: Add `reason` to the `onValueChange`, `onValueComplete` and `onValueInvalid` details. `onValueComplete`
  fires whenever a user change leaves the code full, and not when the `value` prop fills it.
- **Popover**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onEscapeKeyDown`, `onInteractOutside`,
  `onPointerDownOutside`, `onFocusOutside` and `onRequestDismiss` with `dismissable`: a boolean, or a function that gets
  the `reason` and `target` and returns `false` to keep the popover open. In Vue the matching events are removed.

  ```diff
  - <Popover.Root closeOnInteractOutside={false}>
  + <Popover.Root dismissable={isDismissedFromInside}>
  ```

- **Popover**: Replace `autoFocus={false}` with `initialFocusEl={false}` and `restoreFocus={false}` with
  `finalFocusEl={false}`.

- **Popover**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.

- **Popover**: Add `modal="trap-focus"` to trap focus without locking scroll or blocking the page, `parentId`, and the
  `parent-close` reason in `onOpenChange`.
- **Progress**: Remove `defaultValue`, `onValueChange` and the `ValueChangeDetails` type, and remove `setValue`,
  `setToMin` and `setToMax` from the API. Pass `value` from your own state. `value` starts at `min` when omitted.

  ```diff
  - <Progress.Root defaultValue={42} onValueChange={(details) => setValue(details.value)}>
  + <Progress.Root value={value}>
  ```

  In Vue, `v-model` and the `valueChange` event are gone; bind `:value`. In Svelte, `bind:value` is gone; pass `value`.

- **Progress**: Fix a `NaN` percent when `min` equals `max`.
- **RadioGroup**: Remove `RadioGroup.Indicator`. The sliding indicator is no longer part of the radio group.
- **RatingGroup**: Replace `allowHalf` with `step`. Use `step={0.5}` for half stars.

- **RatingGroup**: Replace the item state's `half` with `fill`, how much of the item is highlighted from `0` to `1`.
  Each item sets `--rating-group-item-fill`, so CSS can clip a star at any step. `ark-rating-group-item-indicator` no
  longer sets `data-half`.

  ```diff
  - [data-half] .star { clip-path: inset(0 50% 0 0); }
  + .star { clip-path: inset(0 calc(100% - var(--rating-group-item-fill)) 0 0); }
  ```

- **RatingGroup**: Submit an empty value while unrated, instead of `-1`, so `required` catches it.

- **RatingGroup**: Add `invalid`, and `reason` to the `onValueChange` details.
- **ScrollArea**: Rename the `--thumb-width`, `--thumb-height`, `--corner-width` and `--corner-height` CSS variables to
  `--scroll-area-thumb-width`, `--scroll-area-thumb-height`, `--scroll-area-corner-width` and
  `--scroll-area-corner-height`.

- **ScrollArea**: Add `orientation` (`"vertical"`, `"horizontal"` or `"both"`) and `edgeThreshold`. A vertical area no
  longer sets `min-width: fit-content` on its content, so long text can truncate.
- **SegmentGroup**: Build on `@zag-js/segmented-control` instead of `@zag-js/radio-group`. Parts carry
  `data-segmented-control-*` instead of `data-radio-group-*`, so update selectors.

  ```diff
  - [data-radio-group-item] { }
  + [data-segmented-control-item] { }
  ```

- **SegmentGroup**: Render `SegmentGroup.Item` as a `button` with the `radio` role instead of a `label`. In React, the
  ref is `HTMLButtonElement`.

- **SegmentGroup**: Remove `SegmentGroup.ItemControl` (`ark-segment-group-item-control`).

- **SegmentGroup**: Replace `SegmentGroup.ItemHiddenInput` with `SegmentGroup.HiddenInput`, rendered once inside the
  root. The value submits through one input instead of one per item.

  ```diff
   <SegmentGroup.Item value="react">
     <SegmentGroup.ItemText>React</SegmentGroup.ItemText>
  -  <SegmentGroup.ItemControl />
  -  <SegmentGroup.ItemHiddenInput />
   </SegmentGroup.Item>
  +<SegmentGroup.HiddenInput />
  ```

- **SegmentGroup**: Default `orientation` to `horizontal`.

- **SegmentGroup**: Add `loopFocus` (on by default) to stop arrow keys at the ends, and `Home` and `End` to move to the
  first and last item.

- **SegmentGroup**: Add `previewOnHover` to move the indicator to the hovered item until the pointer leaves the group.
- **Select**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`, a boolean or
  a function given the `reason` and `target`. Return `false` to keep it open. The `SelectFocusOutsideEvent`,
  `SelectInteractOutsideEvent` and `SelectPointerDownOutsideEvent` types are gone; use `SelectDismissDetails`.

  ```diff
  - <Select.Root onInteractOutside={(e) => e.preventDefault()}>
  + <Select.Root dismissable={({ reason }) => !['interact-outside', 'focus-outside'].includes(reason)}>
  ```

  In Vue, the `focusOutside`, `interactOutside` and `pointerDownOutside` emits are removed.

- **Select**: Add `maxSelected`, `pageSize`, and `finalFocusEl` props, and allow `false` for `initialFocusEl`.
- **SignaturePad**: Remove the `easing`, `start`, `end` and `last` options from `drawing`. Strokes always have round
  ends.

- **SignaturePad**: Add the `invalid` prop. `SignaturePad.Root` also picks up `invalid` from `Field.Root`.
- **Slider**: Submit a range's values under `name`, instead of `name[]`.

- **Slider**: Add `scale` for log and custom scales.
  ```tsx
  <Slider.Root scale="log" min={20} max={20000} />
  ```
- **Steps**: Remove `completedValues`, `defaultCompletedValues`, `onCompletedChange` and the `CompletedChangeDetails`
  type. Mark a step done from your own data with `completed: true` on its item.

  ```diff
  - <Steps.Root items={items} completedValues={['shipping']}>
  + <Steps.Root items={items.map((item) => ({ ...item, completed: item.value === 'shipping' }))}>
  ```

- **Steps**: Rename the item flags `disabled` to `hidden` and `editable` to `locked` (`locked: true` replaces
  `editable: false`). Remove `canSkip` and `canComplete` from the API; add `isLastStep` and `completedCount`.

- **Steps**: Rename the `prev-trigger` change reason to `previous-trigger`, and add `reason` to the `onValueChange`
  details: `trigger-click`, `next-trigger`, `previous-trigger`, `skip-trigger` or `script`.
- **TagsInput**: Rename `ItemDeleteTrigger` to `ItemRemoveTrigger` (React, Solid, Svelte, Vue). The part attribute is
  now `data-tags-input-item-remove-trigger`, `ids.itemDeleteTrigger` is `ids.itemRemoveTrigger`, `data-delete-intent` is
  `data-remove-intent`, and the `deleteTagTriggerLabel` and `tagDeleted` translations are `removeTagTriggerLabel` and
  `tagRemoved`.

  ```diff
  - <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
  + <TagsInput.ItemRemoveTrigger>×</TagsInput.ItemRemoveTrigger>
  ```

- **TagsInput**: `HiddenInput` submits each tag as its own value under `name`, instead of one comma-separated string.
  Read them with `formData.getAll(name)`.

- **TagsInput**: Tags are no longer editable by default (React, Solid, Svelte, Vue). Set `editable` to keep inline
  editing.

  ```diff
  - <TagsInput.Root>
  + <TagsInput.Root editable>
  ```

- **TagsInput**: Rename `sanitizeValue` to `normalizeValue`.

- **TagsInput**: Remove a single tag with `api.removeValue(value)`. `api.clearValue()` now only removes every tag; it
  used to take an item id. `api.setValueAtIndex` and `api.clearInputValue` are removed: use
  `api.setValue(api.value.with(index, tag))` and `api.setInputValue('')`. `api.atMax` is now `api.isAtMax`.

- **TagsInput**: `onValueInvalid` reasons are kebab-case (`range-overflow`, `invalid-tag`), and a new `duplicate` reason
  reports a tag that already exists.

- **TagsInput**: Remove `onPointerDownOutside` and `onFocusOutside` (and the Vue `pointerDownOutside` and `focusOutside`
  events). `onInteractOutside` covers both, and its details hold `type`, `target` and `focusable` directly. The
  `TagsInputFocusOutsideEvent`, `TagsInputInteractOutsideEvent` and `TagsInputPointerDownOutsideEvent` types are
  replaced by `TagsInputInteractOutsideDetails`.

- **TagsInput**: Inside `Field.Root`, the field's helper and error text now describe the input through
  `aria-describedby`.
- **Timer**: Rename `progressPercent` to `progress` in the API. It rises from 0 to 1 for a countdown too; use
  `1 - progress` for a draining bar. `reset()` while running returns to the start and stops; use `restart()` to keep
  running.
- **Toast**: Replace `src` in the `onStatusChange` details with `reason`: `timeout`, `close-trigger`, `escape-key`,
  `swipe`, `action` or `script`.

- **Toast**: Each toast is a `group` instead of a `status`, and the group no longer has `aria-live`. Toasts are
  announced through shared live regions. Add `announce` to set how urgently a toast is read, `polite` or `assertive`.

- **Toast**: `action.onClick` receives the click event; call `event.preventDefault()` to keep the toast open.
- **Toggle**: `onPressedChange` receives a details object, `{ pressed }`. Export the `PressedChangeDetails` type
  (`TogglePressedChangeDetails` from the package root).
  ```diff
  - <Toggle.Root onPressedChange={(pressed) => setPressed(pressed)}>
  + <Toggle.Root onPressedChange={(details) => setPressed(details.pressed)}>
  ```
  In Vue, the `pressedChange` event receives the details object; `update:pressed` still receives the boolean.
- **Tooltip**: Remove `closeOnPointerDown`. `closeOnClick` closes the tooltip on a pointer press and on keyboard
  activation.

- **Tooltip**: Remove `closeOnEscape` and `closeOnScroll`. <kbd>Escape</kbd> always closes the tooltip, and scrolling
  closes only a tooltip the pointer opened.

- **Tooltip**: Remove the `aria-label` prop. Set `aria-label` on `Tooltip.Content` instead.

- **Tooltip**: Default `interactive` to `true`, so the tooltip stays open while the pointer moves onto its content.
  ```diff
  - <Tooltip.Root>
  + <Tooltip.Root interactive={false}>
  ```
- **Tour**: Replace `closeOnEscape`, `closeOnInteractOutside`, `onInteractOutside`, `onPointerDownOutside` and
  `onFocusOutside` with `dismissable`, a boolean or a function given the `reason` and `target`. The
  `TourFocusOutsideEvent`, `TourInteractOutsideEvent` and `TourPointerDownOutsideEvent` types are gone; use
  `TourDismissDetails`. In Vue, the matching emits are removed.

  ```diff
  - useTour({ steps, closeOnEscape: false })
  + useTour({ steps, dismissable: false })
  ```

- **Tour**: Remove the `stepId` prop, which never moved the tour. Use `api.start(stepId)` to open at a step.

- **Tour**: `api.next()` and `api.previous()` no longer wrap between the last and first step.
- **Virtualizer**: Rename `estimatedSize` to `estimatedItemSize`. It also takes a number, which is refined with the
  average measured size.

  ```diff
  - useListVirtualizer({ count, estimatedSize: () => 48 })
  + useListVirtualizer({ count, estimatedItemSize: 48 })
  ```

- **Virtualizer**: Measure rendered items and grid rows automatically. The `measure` prop on `ListVirtualizer.Item`,
  `WindowVirtualizer.Item` and `GridVirtualizer.Row` is removed. Set `itemSize` when every item has the same size, so
  items aren't measured.

  ```diff
  - useListVirtualizer({ count, estimatedSize: () => 48 })
  + useListVirtualizer({ count, itemSize: 48 })
  - useListVirtualizer({ count, estimatedSize: () => 64 })
  - <ListVirtualizer.Item item={item} measure>
  + useListVirtualizer({ count, estimatedItemSize: 64 })
  + <ListVirtualizer.Item item={item}>
  ```

- **Virtualizer**: Remove the virtualizer's style, ARIA and measurement helpers (`getContainerStyle`,
  `getContainerAriaAttrs`, `getContentStyle`, `getItemStyle`, `getItemAriaAttrs`, `getRowStyle`, `getCellStyleInRow`,
  `getScrollHandler`, `item.measureElement`, `row.measureRow` and the rest). Use the prop getters `getRootProps`,
  `getContentProps`, `getItemProps`, `getRowProps` and `getCellProps`. The parts use them, so this only affects code
  that calls the virtualizer directly.

- **Virtualizer**: `scrollToIndex` and the grid's scroll methods default to `align: "auto"`, scrolling only when the
  item isn't fully visible.

- **Virtualizer**: Add the new zag options, such as `itemSize`, `stickToEnd`, `onEndReached`, `retainedIndexes` and
  `aria`, and the `scrollToEnd()`, `getItemMetrics()` and `remeasure()` methods.

### Added

- **Autocomplete**: Add the Autocomplete component, a text input that suggests completions as the user types. Unlike
  Combobox, its value is the text itself, so any text is valid.
- **Combobox**: Add `Combobox.ChipGroup`, `Combobox.Chip` and `Combobox.ChipRemoveTrigger` to show selected items as
  removable chips next to the input, with keyboard support for moving between and removing chips.
- Add the `Command` component for command palettes and quick switchers. Focus stays in the input while the arrow keys
  move the highlight, and Enter or a click calls `onSelect`.
  ```tsx
  <Command.Root collection={collection} onSelect={(details) => run(details.itemValue)}>
    <Command.Label>Commands</Command.Label>
    <Command.Control>
      <Command.Input placeholder="Type a command or search..." />
    </Command.Control>
    <Command.Context>
      {(command) => (
        <Command.List>
          {command.collection.items.map((item) => (
            <Command.Item key={item.value} item={item}>
              <Command.ItemText>{item.label}</Command.ItemText>
            </Command.Item>
          ))}
        </Command.List>
      )}
    </Command.Context>
    <Command.Empty>No results found</Command.Empty>
  </Command.Root>
  ```
  Items are fuzzy-matched on their text and `keywords`; pass `filter` to replace it. Build the collection with the new
  `createPageListCollection` for nested pages: an item's `parent` puts it on that item's page, and Backspace goes up.
- **DatePicker, DateInput**: Inside `Field.Root` (`ark-field` on web), the field now labels and describes the control,
  including both ends of a range, and passes on `disabled`, `invalid`, `required` and `readOnly`.
- **Highlight**: Add `HighlightFuzzy` and `useHighlightFuzzy` (`<ark-highlight-fuzzy>` on web), which mark the letters a
  fuzzy search matched, like `btn` in `button`. It ships separately from `Highlight`, so `Highlight` stays the same
  size.
- **InfiniteScroll**: Add the `InfiniteScroll` component and the `useInfiniteScroll` hook. Place
  `InfiniteScroll.Sentinel` after the last item of any scroll container, and `onLoadMore` runs as it scrolls into view.
  `InfiniteScroll.Indicator` shows the `loading` or `complete` state. `InfiniteScroll.Root` renders no element.
- Add `Menu.Input` and `Menu.List` for filterable menus. Filter the items yourself, for example with `useFilter` and
  `useListCollection`, and the input keeps focus while the arrow keys move the highlight through the list.
  ```tsx
  <Menu.Root popupType="dialog">
    <Menu.Trigger>Actions</Menu.Trigger>
    <Menu.Positioner>
      <Menu.Content>
        <Menu.Input value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
        <Menu.List>{/* filtered items */}</Menu.List>
      </Menu.Content>
    </Menu.Positioner>
  </Menu.Root>
  ```
  Set `popupType="dialog"` so the popup is a dialog holding the input and the `menu` list. `autoHighlight` on
  `Menu.Root` highlights the first match as the query changes, or always with `"always"`. Submenus can have their own
  input, and Escape or the left arrow on an empty input returns to the parent's.
- Add the `Meter` component, which displays a numeric value within a known range, such as disk usage or battery level.
  ```tsx
  <Meter.Root value={24}>
    <Meter.Label>Storage used</Meter.Label>
    <Meter.ValueText />
    <Meter.Track>
      <Meter.Indicator />
    </Meter.Track>
  </Meter.Root>
  ```
  `low`, `high`, and `optimum` grade the value the way the HTML `<meter>` element does, exposed as `data-state`
  (`optimal`, `suboptimal`, or `least-optimal`) for styling. The value is formatted with `Intl.NumberFormat` and
  announced through `aria-valuetext`.
- Render `Pagination.Item`, `Pagination.PrevTrigger`, `Pagination.NextTrigger`, `Pagination.FirstTrigger` and
  `Pagination.LastTrigger` as anchors when the machine is `type="link"`. They rendered buttons carrying the `href` the
  machine emits, which navigates nowhere.
- **Dialog, Drawer, Popover, Menu, DatePicker, ColorPicker**: A popup rendered inside another popup's `Root` or
  `RootProvider` now knows its parent even when a portal moves it out of the parent's DOM and it opens without a
  trigger, so closing the parent closes it with the `parent-close` reason. `parentId` is no longer a prop: the parent
  passes its id through context.

- The `use*` hooks of these popups return `id`, the machine's id, which `Root` and `RootProvider` pass to nested popups.
- Add the `NumberFlow` component, which animates a number by rolling each digit to its new value.
  ```tsx
  <NumberFlow.Root value={price} formatOptions={{ style: 'currency', currency: 'USD' }}>
    <NumberFlow.Segments />
    <NumberFlow.HiddenValueText />
  </NumberFlow.Root>
  ```
  Formatting goes through `Intl.NumberFormat`, including currency, percent, compact notation, and non-Latin numeral
  systems. `spinMode` picks how digits roll: the way the value moved (`auto`), along their shortest path, always up or
  down, or through every value in between (`continuous`), with configurable `spinTiming` (including `stagger`) and
  `transformTiming`. The number snaps instead of rolling when the user prefers reduced motion, and `aria-live` announces
  the settled value to screen readers. Use `Segments` for the default rendering, or compose `Digit`, `DigitTrack`,
  `DigitCell`, and `Symbol` to style individual digits and symbols.
- **Select, Combobox, Listbox**: Add a `SelectAll` part, an option at the top of the list that selects every enabled
  item, or clears them when all are picked. Arrow keys reach it, it gets `data-state="indeterminate"` when only some
  items are picked, and it's hidden unless the component allows multiple values. In Combobox it selects the items that
  match the input.

- **Select**: Add `Input` and `Empty` parts to search a long list. Filter the collection as people type, set
  `popupType="dialog"`, and `Select.Empty` shows its children when nothing matches.

- **Select (web)**: Add the `popup-type` attribute.
- **Select**: Add `Select.HiddenInput`, which submits the value through hidden inputs instead of a hidden `<select>`.
  Use it for large or virtualized collections, where `Select.HiddenSelect` would render an `<option>` per item.
- **ScrollArea**: Add the `useStickToBottom` hook for chat and log views. It keeps the newest rows in view, stops
  following when the user scrolls up, and reports `unseen` when rows arrive below. Call `scrollToBottom` to follow
  again.
- **Storage**: Add `@ark-ui/<framework>/storage`. Create a value with `createLocalStorage`, `createSessionStorage` or
  `createCookieStorage`, then read and write it with `useStorage`, which updates when it changes on the page or in
  another tab. Web exports the three creators.
- **Timers**: Add `useTimeout` and `useAnimationFrame` from `@ark-ui/<framework>/timers`. Each keeps one pending call
  and cancels it when the component unmounts.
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
- **AngleSlider**: Add PageUp and PageDown, make ArrowUp increase the angle like other sliders, and add `reason` to the
  `onValueChange` and `onValueChangeEnd` details.
- **Checkbox**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).

- **Checkbox**: Fix `setChecked` and `toggleChecked` on a controlled checkbox reporting a second change that undid the
  first.
- **Dialog**: Export `isDismissedFromInside` for `dismissable`. It lets <kbd>Escape</kbd> close the dialog but not an
  outside press or focus, the replacement for `closeOnInteractOutside={false}`.

- **Drawer**: Export `isDismissedFromInside` for `dismissable`. It lets <kbd>Escape</kbd> and a swipe close the drawer
  but not an outside press or focus, the replacement for `closeOnInteractOutside={false}`.

- **Popover**: Export `isDismissedFromInside` for `dismissable`. It lets <kbd>Escape</kbd> close the popover but not an
  outside press or focus, the replacement for `closeOnInteractOutside={false}`.

  ```tsx
  import { Dialog, isDismissedFromInside } from '@ark-ui/react/dialog'
  ;<Dialog.Root dismissable={isDismissedFromInside} />
  ```

- **Dialog**: Export the `DialogDismissable` and `DialogOpenChangeReason` types.

- **Drawer**: Export the `DrawerDismissable` and `DrawerOpenChangeReason` types.

- **Popover**: Export the `PopoverDismissable` and `PopoverOpenChangeReason` types.

- **HoverCard**: Export the `HoverCardDismissable` and `HoverCardOpenChangeReason` types.

- **Menu**: Export the `MenuDismissable` and `MenuOpenChangeReason` types.

- **Select**: Export the `SelectDismissable` and `SelectOpenChangeReason` types.

- **Combobox**: Export the `ComboboxDismissable` and `ComboboxOpenChangeReason` types.

- **ColorPicker**: Export the `ColorPickerDismissable` and `ColorPickerOpenChangeReason` types.

- **Tour**: Export the `TourDismissable` type.

- **DatePicker**: Export the `DatePickerOpenChangeReason` type.

- **Tooltip**: Export the `TooltipOpenChangeReason` type.

- **FloatingPanel**: Export the `FloatingPanelOpenChangeReason` type.
- **Pagination**: Add `disabled` to ignore presses on pages and triggers, and `reason` to the `onPageChange` details.
- **PasswordInput**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).

- **PasswordInput**: Add `capsLock` to the API and `data-capslock` to every part while Caps Lock is on and the input has
  focus.

- **PasswordInput**: Add `reason` to the `onVisibilityChange` details, and hide the password when the form submits or
  the page is hidden.
- **QrCode**: Add `shape`, `finderMode` and `excavate` to the root.
- **Splitter**: Add `largeStep` to set how far `Shift` and an arrow key move a handle, and `reason` to the `onResize`
  and `onResizeEnd` details.
- **Switch**: Inside `Field.Root`, the field's helper and error text now describe the control through `aria-describedby`
  (React, Solid, Svelte and Vue).

- **Switch**: Add `role="switch"` to the hidden input, so screen readers announce a switch.
- **Tabs**: Add `previewOnHover` to move the indicator to the hovered tab until the pointer leaves the list.
- **TreeView**: Add `reason` to the `onSelectionChange`, `onExpandedChange` and `onCheckedChange` details.

- **TreeView**: Remove `aria-current` from selected nodes. `aria-selected` already marks them.

- **TreeView**: Label `TreeView.NodeCheckbox` with its node's text.

- **TreeView**: Fix `*` adding leaf nodes to the expanded value, `Ctrl+A` select-all on Windows and Linux, and
  `api.select([...])` selecting several nodes in single selection.

### Fixed

- `asChild` is no longer marked deprecated. It stays supported alongside `render`, matching the web package's `as-child`
  attribute. Use `render` when you need the part's state.
- **ColorPicker**: Inside a `Field`, the hidden input now takes the field's control id, so the field label and native
  validation target it. Svelte already did this.
- **ColorPicker**: Add `oklab` and `oklch` to the options `ColorPicker.FormatSelect` renders, and render your own
  children in place of the default options when you pass them.
- **DatePicker**: `MonthSelect` and `YearSelect` disable the options outside `min` and `max`, so they can no longer be
  picked.
- **Field**: Fixed helper and error text not being announced on the focused element of Select, TagsInput, ColorPicker,
  FileUpload, SignaturePad, RatingGroup and PinInput. `PinInput.Control` now renders as a labelled group.
- **Field**: Fixed `ids.root` being ignored and `ids.control` being applied to the root element instead of the control.
- **FileUpload**: Fixed `Field.Root readOnly` not making the file upload read-only.
- **FileUpload**: Fixed `FileUpload.ItemPreviewImage` revoking its blob URL on every re-render, which caused
  intermittent `ERR_FILE_NOT_FOUND` requests. The URL is now recreated only when the file changes.
- **PasswordInput**: Fix `PasswordInput.Context`, which required an unused `value` prop. It now only exposes the context
  through its default slot, like the other `Context` components.
- **Menu**: Forward `value` on `Menu.ContextTrigger` the same way `Menu.Trigger` does. In web, set it with the `value`
  attribute on `ark-menu-context-trigger`.
- Fix part types that named a different element than the one the part renders.
  - React: the refs of `Clipboard.ValueText`, `ColorPicker.ValueText`, `Combobox.ItemText`, `Select.ItemText` and
    `Slider.ValueText` are now `HTMLSpanElement`, `FloatingPanel.Title` is `HTMLHeadingElement`, and
    `FileUpload.ItemPreview` is `HTMLDivElement`.
  - Solid: `ColorPicker.ChannelSliderValueText` takes `span` props.
  - Svelte: `TreeView.Tree` takes `div` props and `AngleSlider.ValueText` takes `span` props.
  - Vue: `Drawer.Trigger`, `Drawer.CloseTrigger` and `PasswordInput.VisibilityTrigger` accept button attributes,
    `PasswordInput.Input` accepts input attributes, and `PasswordInput.Label`, `SignaturePad.Label` and
    `ColorPicker.ChannelSliderLabel` accept label attributes.
- **Tabs**: Fix the old panel showing alongside the new one for a frame when switching tabs. Vue's `usePresence` now
  passes `immediate` to the machine, and web tab content hides its old panel in the same frame.
- **Toc**: Fix `Toc.Indicator` rendering a `div` inside the `ul` of `Toc.List`; it now renders an `li` hidden from
  screen readers.
- **Toc**: Add `getNavProps()` to `useToc` and render `Toc.Nav` with it. `Toc.Nav` rendered the root props, so it
  carried `data-toc-root` and no `id`. It now carries `data-toc-nav` and its own `id`, so update any styles that target
  the nav through `[data-toc-root]`.

- **Toc**: Move `aria-labelledby` from `Root` to `Nav`, and render the root props on `RootProvider` in React and on
  `Root` in Svelte so the indicator keeps its position.

- **Toc (Svelte)**: `Toc.Nav` now reads the Toc from `Toc.Root` like the other frameworks and no longer accepts `useToc`
  props or creates its own Toc. Wrap it in `Toc.Root` if you were rendering it on its own.
- **Toc**: Fix type declarations failing under `moduleResolution: node16` and `nodenext` without `skipLibCheck`.
- **Tooltip**: Fix a controlled tooltip opening without asking when the pointer moves onto it right after another
  tooltip closed. It now calls `onOpenChange` and waits for `open` to change, so it can refuse the open.
- **React factory**: `ark.*` element components now show their tag name (for example `div`) as their display name in
  React DevTools.

- **Vue Format.Number**: `currencyDisplay` and `currencySign` are typed with the values `Intl.NumberFormat` accepts.
- **Virtualizer**: `useListVirtualizer` and `useGridVirtualizer` now re-measure when the scroll container resizes
  (`observeScrollElementSize` defaults to `true`), matching `@ark-ui/web`. Lists mounted inside a hidden tab, dialog or
  collapsed panel no longer render empty. Pass `observeScrollElementSize: false` to opt out.
- **Checkbox**: Fix `<Checkbox.Root default-checked>` and `<Checkbox.Root checked>` without a value rendering unchecked.
  Vue now reads the bare attribute as `true`.
- **ColorPicker, Combobox, DatePicker, Dialog, Drawer, FloatingPanel, HoverCard, Menu, Popover, Select, Tooltip**: Fix
  `Root` not declaring `enterComplete`. `usePresence` already emits it, so Vue warned that the event was undeclared.
- **Field**: Fix `Field.Input`, `Field.Textarea`, and `Field.Select` clearing native initial values (`defaultValue`,
  `<option selected>`) when used without `v-model`.
- **Highlight**: Fix duplicate `HighlightChunk` identifier error in `useHighlight` types when `skipLibCheck` is `false`.
- All `use*` composables now accept a getter for their props (`MaybeRefOrGetter`), so reactive values can be passed
  without `computed` or object getters:
  ```ts
  const combobox = useCombobox(() => ({
    collection: collection.value,
    onInputValueChange: ({ inputValue }) => filter(inputValue),
  }))
  ```
  Plain objects, `ref`s and `computed`s keep working.
- **JsonTreeView**: Fix `JsonTreeView.Tree` with `indent-guide` rendering no built-in indent guides when no
  `indentGuide` slot is provided, and an empty `BranchIndicator` when no `arrow` slot is provided.
- **Presence**: Content that starts open with `unmountOnExit` now unmounts when it closes. This affects every component
  built on presence, such as Dialog, Popover, Menu, Select, Tabs, Tooltip and Swap.

- **DownloadTrigger**: Your `onClick` now runs before the download, so calling `event.preventDefault()` stops it.
- Sync Vue prop and emit types with zag, adding props and events Vue was missing:
  - `SegmentGroup`: `invalid` and `required`
  - `DateInput`: `createCalendar` and `isDateUnavailable`
  - `Pagination`: `boundaryCount`
  - `Tour`: `scrollToTargetFn`
  - `Toggle` and `ImageCropper`: `id`
  - `Drawer`: `stack`, plus the `escapeKeyDown`, `focusOutside`, `interactOutside`, `pointerDownOutside` and
    `requestDismiss` events
  - `NumberInput`: the `valueCommit` event
- **Dialog, Drawer, Menu, Popover**: Fix the `requestDismiss` event type, which pointed at a path inside `node_modules`.
- **Timer**: Fix `Timer.Item` dropping the element passed through its default slot when using `asChild`. The element is
  now rendered and receives the item attributes, and the formatted value is used only as fallback content.
- **Toast**: Fix `Toast.Root` with `asChild` applying the root attributes to the internal ghost element instead of the
  slotted element.
- Fix Dialog, Drawer, Menu and Popover triggers pointing `aria-controls` at content that isn't mounted yet when
  `lazyMount` is set.
- **Command**: Highlight the first match as you type with the combobox's new `autoHighlight` option. Behavior is
  unchanged.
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

## [6.0.0-next.0] - 2026-10-05

### Changed

- **Breaking:** `Toaster` no longer accepts `render` or `asChild`, and `ToasterState` is gone. `Toaster`'s children
  belong to the machine (one actor per toast), not the consumer, so `render` handed over an element whose children had
  to be passed through untouched — and every framework broke that differently, silently dropping the toasts. Style the
  group with CSS instead: it already carries `data-placement`, `data-side` and `data-align`. To wrap the toasts in your
  own element, put that element around `Toaster`.
- **Breaking:** `useCollator` now returns the collator directly instead of an accessor, so `compare` can be used or
  destructured the same way as in React. The collator still follows locale changes.
  ```diff
  - const collator = useCollator()
  - collator().compare(a, b)      // Solid, Svelte
  - collator.value.compare(a, b)  // Vue
  + const collator = useCollator()
  + collator.compare(a, b)
  ```
- **Breaking:** `useFilter` now returns the filter methods directly instead of an accessor, so `contains`, `startsWith`,
  and `endsWith` can be destructured the same way as in React. The methods still follow locale changes. Migrate by
  dropping the accessor call:
  ```diff
  - const filters = useFilter({ sensitivity: 'base' })
  - filters().contains(text, query)   // Solid, Svelte
  - filters.value.contains(text, query) // Vue
  + const { contains } = useFilter({ sensitivity: 'base' })
  + contains(text, query)
  ```
- Replace `data-scope` and `data-part` with a single attribute per part. `data-scope="popover" data-part="trigger"` is
  now `data-popover-trigger`. The attribute comes from zag's anatomy rather than from a wrapper in Ark, so it stays in
  step with the machine. Selectors written against the old pair need updating:
  ```diff
  - [data-scope='popover'][data-part='trigger'] { }
  + [data-popover-trigger] { }
  ```
- Move every component onto zag v2. Machines now take their props through a single `props` object and expose state with
  `getXState()` alongside the existing `getXProps()` getters. Components that changed shape in zag are reflected here:
  `FloatingPanel.ResizeTrigger` takes a `placement` instead of an `axis`, `ImageCropper` takes `placement` instead of
  `position`, `PinInput` requires `count`, and `Carousel` no longer takes `slideCount` or `padding`.

### Added

- Add the `Accordion.ItemHeader` part, which zag has had since `itemHeader` joined its anatomy but Ark never wired up.
  It renders an `h3` and wraps the trigger, which is what the ARIA accordion pattern asks for — without it the triggers
  are bare buttons and screen reader users cannot navigate between sections by heading. Its `render` receives the item
  state (`expanded`, `disabled`, `focused`).
  ```diff
    <Accordion.Item value={item.value}>
  -   <Accordion.ItemTrigger>
  -     {item.title}
  -   </Accordion.ItemTrigger>
  +   <Accordion.ItemHeader>
  +     <Accordion.ItemTrigger>
  +       {item.title}
  +     </Accordion.ItemTrigger>
  +   </Accordion.ItemHeader>
      <Accordion.ItemContent>{item.content}</Accordion.ItemContent>
    </Accordion.Item>
  ```
  An `h3` carries browser default margin and font-size, so reset them on the part when adopting it.
- Announce empty, loading and error states to screen readers. **`Combobox.Empty` and `Listbox.Empty` are breaking
  changes.** They used to render `role="presentation"` inside the `List`, and unmount entirely when the collection was
  not empty. Both defeated the purpose:
  - A `role="listbox"` may only own `option` and `group` elements, so the message was pruned from the accessibility
    tree. The listbox reported as empty and the text existed for sighted users only.
  - A live region only announces a change to a region already in the accessibility tree, so mounting the element at the
    same moment its text appears announces nothing. `Empty` now stays mounted and swaps only its children, renders as a
    sibling of `List` rather than inside it, and carries `role="status"` with `aria-live="polite"` and
    `aria-atomic="true"`. Move it out of `List` and put the styled message in a child element — the part itself
    collapses to zero height while there is nothing to say:
  ```diff
    <Combobox.Content>
  -   <Combobox.List>
  -     <Combobox.Empty className={styles.Item}>No results found</Combobox.Empty>
  +   <Combobox.Empty>
  +     <div className={styles.Empty}>No results found</div>
  +   </Combobox.Empty>
  +   <Combobox.List>
        {/* items */}
      </Combobox.List>
    </Combobox.Content>
  ```
  **Adds a `Status` part** to `Combobox`, `Listbox` and `Select`: an always-mounted polite live region whose content the
  consumer drives. `Empty` keys off `collection.size === 0`, which is also true while an async list is loading, so it
  cannot distinguish "loading" from "genuinely empty" and cannot carry an error message. `Status` covers those. Zag
  announces the highlighted option and nothing else, so neither state reached a screen reader before this.
- Add the `Menubar` component, an application-style menu bar that coordinates a row of `Menu`s. `Menubar.Root` owns
  roving tabindex, arrow/Home/End navigation and typeahead across the triggers, and hands each top-level `Menu` the
  config it needs to behave as a menubar menu. Menus read that from context, so no extra prop or wrapper is involved:
  ```tsx
  <Menubar.Root>
    <Menu.Root>
      <Menu.Trigger>File</Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>{/* ... */}</Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
    {/* more menus */}
  </Menubar.Root>
  ```
  Menus must be portalled. The menubar treats every `[role=menuitem]` inside its root as one of its own items, so
  content rendered inline would be picked up as a trigger. Once one menu is open, arrowing or hovering to a sibling
  switches to it. Both the outgoing and incoming content get `data-instant` for that swap, so styles can skip the
  open/close animation while only the first open animates:
  ```css
  .Content[data-instant] {
    animation: none;
  }
  ```
  Nested submenus work as usual via `Menu.TriggerItem`, and a `Menu.Trigger` marked `disabled` is skipped by keyboard
  navigation and does not open on hover. `Menu.Root` and `useMenu` no longer accept a `menubar` prop. It was only ever
  meant to be supplied by a parent menubar, and is now always read from `Menubar.Root`'s context.
- **Svelte breaking**: `Dialog`'s `Positioner`, `Root`, `RootProvider`, `Title` and `Trigger` exports are now prefixed
  (`DialogPositioner` and so on). `StepsStepChangeDetails` is now `StepChangeDetails`, `ColorPickerColor` is `Color`,
  and `TabsContentState` / `TabsTriggerState` are `TabContentState` / `TabTriggerState`. Internals the other frameworks
  keep private are no longer exported, including `CheckboxProvider`, `splitCollapsibleProps` and
  `useTreeViewNodePropsContext`. Fix `render` receiving empty state in eleven Svelte parts, among them `Accordion.Item`,
  `Toast.Root` and `Select.Root`. Add `TimerTickDetails` to every framework, and `JsonTreeViewRootBaseProps` /
  `JsonTreeViewTreeBaseProps` to react, solid and vue.
- Add `render` as the way to compose a part with your own element, and deprecate `asChild`. `render` is explicit about
  which element is being replaced, and it hands you the part's state as well as its props, so an indicator can render
  from what the machine knows rather than from a CSS attribute selector. Each framework spells it the way that framework
  composes: a prop in React and Solid, a slot in Vue, a snippet in Svelte.
  ```diff
  - <Popover.Trigger asChild>
  -   <MyButton>Open</MyButton>
  - </Popover.Trigger>
  + <Popover.Trigger render={<MyButton>Open</MyButton>} />
  ```
  `asChild` still works and is marked deprecated, but it is not being removed. Prefer `render` for new code.
- Add the `Virtualizer` utility for rendering large lists, grids, and window-scrolled content.
  - `useListVirtualizer`, `useGridVirtualizer`, `useWindowVirtualizer` hooks
  - `ListVirtualizer`, `GridVirtualizer`, `WindowVirtualizer` components
  - `measure` prop on `Item` and `Row` to size items from the DOM instead of the estimate

### Fixed

- **Select**: Export `SelectIntlTranslations`, `SelectPositioningOptions`, `SelectScrollToIndexDetails` and
  `SelectSelectionDetails`.
  - **Clipboard**: Export `ClipboardValueChangeDetails`.
  - **DateInput**: Export `DateInputPlaceholderChangeDetails`.
  - **ImageCropper**: Export `ImageCropperRect`.
  - **QrCode**: Export `QrCodeValueChangeDetails`.
  - **Steps**: Export `StepInvalidDetails`. In Vue, this fixes TS2883 ("cannot be named without a reference to …") when
    emitting declarations for a component that wraps one of these roots, for example a generic `Select.Root` wrapper
    built with pnpm.
- **Field**: Fix `Field.ErrorText` not being announced by VoiceOver and Narrator. It is now linked via
  `aria-describedby` instead of `aria-errormessage`, since screen reader support for `aria-errormessage` is still
  incomplete.
  ```diff
  - expect(input).toHaveAccessibleErrorMessage('Error Info')
  + expect(input).toHaveAccessibleDescription(expect.stringContaining('Error Info'))
  ```
- **Progress, QrCode**: Fix `Root` not emitting `valueChange` and `update:modelValue`, so `v-model` stayed stale after
  `setValue()` from context.
  - **QrCode**: Fix `QrCode.Context` being undefined because it was exported under the wrong name.
- Migrate the `Presence` and Svelte `Menu` parts off the legacy `data-scope`/`data-part` attributes. `Presence` now
  renders the unified `data-presence-root` attribute, and the Svelte `Menu.Separator`/`Menu.Trigger` parts drop the
  redundant hardcoded attributes in favour of the ones Zag emits (`data-menu-separator`, `data-menu-trigger`).
- Fix `./hotkeys` and `./interaction` entrypoints missing from the published `exports` map. The build files shipped, but
  the publish config (`clean-package`) maintains its own `exports` map and was never updated when the `hotkeys` and
  `interaction` primitives were added, so `import { useHotkeys } from '@ark-ui/react/hotkeys'` failed with
  `ERR_MODULE_NOT_FOUND`. Both entrypoints are now included in the published map for every framework.
- Fix `Toaster` dropping the group props it accepts. `dir` and `getRootNode` were typed on the component but never
  reached the group machine — the locale and environment contexts always won, and both props were spread onto the region
  element instead. The toast region's `aria-label` is now settable through a `label` prop, which is forwarded to
  `getGroupProps`.
- Fix `Tour.Spotlight` disappearing immediately when the tour closes, so its exit animation can run. It also now sets
  `data-state`.
- Export the missing Tour types, including `TourStepsChangeDetails` for `onStepsChange`, and add flat `Tour*` aliases
  for the step, action, and callback detail types.
- `DatePicker.View` (react, solid, vue) and `AngleSlider.ValueText` (react) hand-rolled their props instead of calling
  zag's getter, so they rendered without a `data-part` attribute — `[data-date-picker-view]` and
  `[data-angle-slider-value-text]` selected nothing. `DatePicker.View` was also missing `data-view`.
- Fix `aria-label` and `aria-labelledby` being ignored on `AngleSlider.Root`, `Slider.Root`, `Dialog.Root`, `Menu.Root`,
  and `Tooltip.Root`. For example, `<AngleSlider.Root aria-label="Rotation">` now names the thumb.
- Fix `Avatar.Image`, `ImageCropper.Image`, `Menu.Separator`, and `PasswordInput.Input` rendering nothing when using
  `asChild`.
- Fix optional boolean props on non-root parts being forced to `false`. Vue casts an absent boolean prop to `false`
  rather than leaving it `undefined`, so zag never saw the prop as unset and its own default never applied. Root
  components already guarded against this with `BooleanDefaults`; the parts did not. Three visible consequences, now
  fixed:
  - `Accordion.Root disabled` did not reach its items. The item sent `disabled: false`, and zag resolves
    `props.disabled ?? prop("disabled")`, so the explicit `false` won over the root's value.
  - `ColorPicker.Swatch` and `ColorPicker.ValueSwatch` rendered hex instead of the picker's format, because
    `respectAlpha` arrived as `false` and zag chose `toString("hex")` over `toString("css")`.
  - `NavigationMenu.Link` did not close the menu on click, because `closeOnClick` arrived as `false`.
- **Select, Listbox, TreeView**: Fix `Context` slot items typed as `unknown` inside generic wrapper components.
  - Fix `Cannot find name '__VLS_Slots'` type errors when `skipLibCheck` is disabled.
- **Highlight**: Fix `class`, `style` and other attributes not being forwarded to the rendered `<mark>` elements.
- **ImageCropper**: Fix `ImageCropper.Root` ignoring all of its props, such as `fixedCropArea`, `aspectRatio`, and
  `initialCrop`.
  - **DatePicker**: Fix `DatePicker.Input` not committing the typed date on blur by default.
  - **Toc**: Fix `Toc.Root` not auto-scrolling to the active item by default.
- **JsonTreeView**: Fix `v-model:expanded-value`, `v-model:selected-value`, `v-model:checked-value` and
  `v-model:focused-value` not updating, and the tree not re-rendering when `data` changes. `useJsonTreeView` now also
  reacts to `data` changes.
- **Combobox**: Fix `select` event not being emitted when an item is selected.
  - **Menu, Popover**: Fix `requestDismiss` event not being emitted when a parent layer closes.
- **NumberInput**: Fix `NumberInput.ValueText` rendering empty when used without a default slot. It now displays the
  current value.
- Remove the `portalled` prop from `Popover.Root`. Zag v2 dropped `portalled` — portalling is auto-detected from where
  the content is rendered — and React, Solid, and Svelte already removed it. Vue still declared the prop, so it lingered
  as dead surface that did nothing. Decide portalling by rendering the content inside `Portal` or not; there is no prop
  to set.
- Fix the `render` slot being ignored on component parts. Parts forwarded only their default slot, so a consumer's
  `#render` slot never reached the factory and its content was dropped. The part's props still landed, because they come
  from the machine's prop getters rather than from the slot, which made the part look correct while silently discarding
  what was passed to it. `Popover.Trigger` also forwards its state now, so `#render="{ props, state }"` can read
  `state.open`.
- Forward Zag `get*State` results into the `render` slot on Vue parts. Parts that expose a state getter now pass that
  object as `state`, so `#render="{ props, state }"` receives the machine's part state instead of a hand-built
  `{ open }` object.
- Fix `Select.HiddenSelect` rendering a stray `>` as text in every option, so each one read `Label >`.
- **Tour**: Fix `Tour.RootEmits` declaring `statusChange`, `stepChange` and other machine events that `Tour.Root` never
  emits. It now only declares `enterComplete` and `exitComplete`. Pass `onStatusChange`, `onStepChange` and the other
  callbacks to `useTour` instead.
  - **Presence**: Fix the `enterComplete` and `exitComplete` event descriptions being swapped.
- **TreeView**: Fix `TreeView.RootEmits<T>` and `useTreeView` losing the node type, so `selectedNodes`, `expandedNodes`
  and `focusedNode` are typed as `T` instead of `TreeNode`.
- Move to zag `2.0.0-next.2` and drop the shims it makes unnecessary. `normalizeHotkey` and the `Platform` re-export are
  back in `@zag-js/hotkeys`, and `@zag-js/presence` now calls `onEnterComplete`, so Ark's local stand-ins for all three
  are gone. **Svelte:** the `useX` hooks now require an `id`. `useMachine` began taking `InputProps<T>` rather than
  `Partial<T["props"]>`, which surfaced that Svelte never passed one — two hook instances on a page rendered the same
  element ids (`undefined:trigger` for both). Svelte can only mint an id inside a component (`$props.id()` is not
  callable from `.svelte.ts`, and a module counter is not SSR-safe), so the hook has to be given one:
  ```diff
  - const collapsible = useCollapsible()
  + const id = $props.id()
  + const collapsible = useCollapsible({ id })
  ```
  Components are unaffected — `<Collapsible.Root>` and friends still generate their own id, and `id` stays optional on
  them. Note that `$props.id()` may only be called once per component; derive from it if you need two.

## [5.39.1] - 2026-08-28

### Fixed

- **NavigationMenu**: Fix `NavigationMenu.Content` throwing `document is not defined` during SSR.

## [5.39.0] - 2026-08-21

### Added

- **Toc**: Add a table of contents component that tracks which headings are in view as the reader scrolls (preview).

  ```vue
  <Toc.Root :items="items">
    <Toc.Nav>
      <Toc.List><!-- Toc.Item + Toc.Link per heading --></Toc.List>
    </Toc.Nav>
  </Toc.Root>
  ```

- **Hotkeys**: Add a `hotkeys` entrypoint with `useHotkey`, `useHotkeys`, `useHotkeyRegistrations`, `createHotkeyStore`,
  `usePressedKeys`, `useIsKeyPressed`, `useHotkeyRecorder`, `usePlatform` and `useFormatHotkey`.

  ```ts
  useHotkey({ hotkey: 'mod+K', action: openSearch })
  useHotkeys({ commands: [{ hotkey: 'G > H', action: goHome, label: 'Home' }] })
  ```

- **Presence**: Add an `enterComplete` event, emitted when the enter animation finishes.

### Fixed

- Export `ariaAttr` and `dataAttr` from the package root.

## [5.38.2] - 2026-08-17

### Fixed

- **DatePicker**
  - Fix `translations` requiring every message.
  - Fix the view trigger's `aria-label` naming the wrong view, and disable it when there's no further view.
  - Fix dates inside a range announcing "Choose" instead of "In range".

- **Overlays**: Fix <kbd>Escape</kbd> being ignored right after an overlay opens.

- **FloatingPanel**
  - Fix closing a panel leaving it on the stack.
  - Fix stack order not applying to the positioner.

- **Checkbox, RadioGroup, Switch**: Fix clicking a label adding `data-focus-visible` to the control.

- **Drawer, NavigationMenu, Steps, Tour**: Fix trigger and close trigger buttons submitting an ancestor form.

- **CascadeSelect, Combobox, Listbox, Menu, Select**: Fix keyboard navigation losing the highlighted item while the
  pointer rests over scrollable content.

- **ImageCropper**: Fix `fixedCropArea` disabling keyboard interaction on the selection. Arrow keys pan the image in
  fixed mode.

- **QrCode**: Fix `getDataUrl()` and the download trigger dropping the overlay.

- **Splitter**: Fix the resize trigger matching `:focus-visible` after a pointer drag.

- **TagsInput**: Fix an XSS vector in the hidden width-measuring element, which set the tag value with `innerHTML`.

## [5.38.1] - 2026-08-07

### Fixed

- **General**
  - Fix `asChild` duplicating the child element's `class`.
  - Fix `asChild` dropping props when a comment or a false `v-if` precedes the child element.
  - Fix missing `*.vue.d.ts` declaration files so `defineProps<*Props>` type imports resolve.

- **DateInput**: Fix segments sharing a `type` all rendering the first match's text, which rendered separators like `:`
  and `,` as `/`.

## [5.38.0] - 2026-08-01

### Added

- **NumberInput**: Add `largeStep` (<kbd>Shift</kbd>, default `10 * step`) and `smallStep` (<kbd>Alt</kbd>, default
  `step / 10`) props.

  ```vue
  <NumberInput.Root :large-step="20" :small-step="0.5" />
  ```

- **Slider**: Add a `largeStep` prop for <kbd>Shift</kbd> and <kbd>PageUp</kbd>/<kbd>PageDown</kbd> (default
  `10 * step`).

- **Dialog / Drawer**: Add `data-autofocus` and `data-no-autofocus` to control which element receives focus on open.

  ```vue
  <Dialog.Content>
    <Dialog.CloseTrigger data-no-autofocus>Close</Dialog.CloseTrigger>
    <input data-autofocus />
  </Dialog.Content>
  ```

- **FocusTrap**: Add `persistentElements` to treat portalled content as part of the trap.

- **ImageCropper**
  - Return the exact `corners` and `outputSize` from `getCropData()` in natural-image pixels.
  - Add `maxSize` to `getCroppedImage()` to cap the output dimensions.
    ```ts
    const blob = await imageCropper.value.getCroppedImage({ maxSize: { width: 512, height: 512 } })
    ```

### Fixed

- **General**
  - Fix `defaultValue` being resolved before `value`.
  - Fix missing `v-model` support for `Drawer` (`open`, `snapPoint`), `Listbox` (`highlightedValue`), `Marquee`
    (`paused`), `DateInput` (`placeholderValue`), and `triggerValue` on Dialog, Drawer, HoverCard, Menu, Popover and
    Tooltip.

- **Presence**: Fix presence-based components leaking detached DOM nodes after each open and close cycle with
  `lazyMount` or `unmountOnExit`.

- **Toast**
  - Expose the toast data generic on `createToaster` so `CreateToasterReturn<T>` can type custom data.
  - Fix a height flicker when expanding the stack in overlap mode.

- **DateInput**
  - Support typing dates with locale-native numerals such as Arabic-Indic and Devanagari.
  - Fix timezone-naive values shifting by the local UTC offset with a custom `formatter` and no `timeZone`.
  - Fix segment text lagging while typing over a committed date.
  - Fix in-progress edits being dropped after auto-advance during fast typing or arrow, Home and End keys.

- **DatePicker**
  - Support typing dates with locale-native numerals.
  - Reorder range dates on blur, matching the other selection paths.
  - Fix the day view flashing when closing from the month or year view.
  - Fix `visibleRangeText` returning a stale value when pickers share a visible range, which caused SSR hydration
    mismatches.
  - Fix disabled and read-only pickers reacting to cell clicks, the clear trigger and presets.
  - Fix `minView`, `maxView` and `defaultView` being ignored when resolving the initial view.
  - Fix `defaultOpen` taking precedence over `open`.
  - Fix `maxSelectedDates` not being enforced on month and year cells in `multiple` mode.
  - Fix keyboard range selection differing from pointer selection.
  - Fix reopening the calendar with only a start date restarting the range instead of resuming it.

- **Menu**: Fix the context menu flashing at the top-left before positioning, including long-press menus on touch.

- **NumberInput**
  - Fix `api.setValue` throwing when passed a number with `formatOptions` set.
  - Fix <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> + arrow keys producing values off the `step` grid.

- **Slider**: Fix <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> + arrow keys producing values off the `step` grid.

- **TagsInput**: Fix `FormData` not reflecting the current tags on native form submit.

- **ColorPicker**: Fix the channel input committing a partial value when pressing <kbd>Enter</kbd> to confirm an IME
  composition.

- **Drawer**
  - Fix the backdrop flickering on a controlled close when the `open` setter is async.
  - Fix `Root` and `RootProvider` not emitting `exitComplete` after the close animation.
  - Fix `Drawer.Root` rejecting `null` for `snapPoint` and `defaultSnapPoint`.

- **Field**
  - Fix `Field.Input`, `Field.Textarea` and `Field.Select` crashing when rendered outside `Field.Root`.
  - Fix `Field.Textarea` with `autoresize` dispatching a synthetic `input` event when `value` is set programmatically,
    which broke controlled state.

- **FileUpload**: Fix `FileUpload.Root` ignoring the controlled `acceptedFiles` prop.

- **JsonTreeView**: Fix `JsonTreeView.RootProvider` not forwarding root HTML props such as `class` and `asChild`.

- **Overlays**
  - Fix closing an overlay stealing focus back from an element the app focused in the meantime.
  - Fix closing a nested overlay throwing when the outer container has no connected focusable element.
  - Fix the focus ring not showing on the returned-to element after closing with <kbd>Escape</kbd>.
  - Fix scroll lock targeting `<body>` when `<html>` is the scroll container.

- **ImageCropper**: Fix `getCroppedImage()` and `getCropData()` returning the wrong region after rotating or flipping.

- **Marquee**: Fix scroll speed depending on content width.

- **Popover**: Fix tabbing out of portalled content looping back in when the trigger is the last tabbable element.

- **SignaturePad**
  - Fix `SignaturePad.Root` ignoring the controlled `paths` prop.
  - Fix controlled `paths` drifting out of sync. The in-progress stroke now stays in `onDraw.currentPath` until the
    stroke ends instead of being appended to `paths`.

- **Splitter**
  - Fix collapsed panels sizing to `minSize` instead of `collapsedSize`.
  - Fix keyboard resizing breaking when a resize trigger got focus while hovered.

- **Tour**
  - Fix dismissing a tour from a step's `effect` skipping cleanup and the `completed` status.
  - Fix a tooltip step's position resetting when the tour closes.
  - Fix a step action with `action: "skip"` doing nothing.

## [5.37.2] - 2026-06-08

### Fixed

- Fix declaration file paths so the published export maps resolve to existing types.

## [5.37.1] - 2026-06-06

### Fixed

- **DateInput**
  - Fix `DateInput.Segment` falling out of sync with the latest segment state while typing.
  - Fix segment placeholders for locales with explicit script subtags.

- **Drawer**: Fix flickering when a controlled drawer is swiped or backdrop-closed while the `open` setter is async.

- **ImageCropper**: Fix `getCroppedImage` and `getCropData` returning the wrong region when the image is displayed at a
  size different from its natural resolution.

- **PinInput**: Fix `data-filled` being set on every input on first render.

- **SignaturePad**: Fix the `dir` prop not being forwarded to the DOM.

## [5.37.0] - 2026-05-26

### Added

- **Floating Components**: Add `data-side` to placement-aware parts so you can style them based on the current placement
  (`top`, `bottom`, `left`, `right`).

  > Affects Color Picker, Combobox, Date Picker, Hover Card, Menu, Popover, Select, Tooltip, and Tour.

- **Date Input**: Add `hideTimeZone` prop. When the value is a `ZonedDateTime`, the `timeZoneName` segment now renders
  automatically — set `hideTimeZone` to hide it. Arrow navigation and auto-advance after typing now reach read-only
  focusable segments too.

- **Splitter**
  - Accept CSS units (`px`, `em`, `rem`, `vh`, `vw`) for `defaultSize`, `minSize`, and `maxSize` in addition to
    percentages.

    ```jsx
    <Splitter.Root
      panels={[
        { id: 'nav', minSize: '240px', maxSize: '480px' },
        { id: 'main', minSize: 30 },
      ]}
      defaultSize={['240px', '60vw']}
    />
    ```

  - Add `resizeBehavior` per panel. Set to `"preserve-pixel-size"` to keep a panel's pixel size constant when the parent
    splitter group resizes.

  - Allow non-panel children (toolbars, rails, status bars) inside the splitter root. Use partial trigger ids
    (`"left:"`, `":right"`) to bind handles around the fixed element.

### Fixed

- **Accordion**: Remove redundant `aria-disabled` from item triggers.

- **Color Picker**: Fire `onValueChangeEnd` when you pick a color with the EyeDropper API — matches the behavior when
  ending a drag on the area or channel sliders.

- **Combobox**: Stop `Enter` from submitting the form when an item is highlighted, or when the typed value will be
  rejected by `allowCustomValue: false`.

- **Date Input**
  - Preserve entered segments when applying min/max. Values clamp segment-by-segment on blur, so `06/15/1999` with min
    `2000-01-01` becomes `06/15/2000` instead of snapping to `01/01/2000`.

  - Fix range mode keyboard navigation so `ArrowRight` moves from the last segment of the start date to the first
    segment of the end date.

  - Fix time-only formatters (no `year` segment) never firing `onValueChange`.

  - Fix `setSegmentValue` reading stale display values.

  - Fix `dayPeriod` (AM/PM) arrow up/down not updating the visible segment when `hourCycle` changes at runtime.

  - Fix typing "A" / "P" on the `dayPeriod` segment not updating the visible AM/PM.

- **Date Picker**
  - Fix clearing the value not resetting `activeIndex` and `hoveredValue` in range mode when input parts are not
    rendered.

  - Fix date input not being writable in locales with multi-character separators (e.g. `cs-CZ`, `sk-SK`, `hu-HU`,
    `ko-KR`).

  - Fix Firefox issue where the native month/year `<select>` was not interactive when the picker is inside a modal
    dialog.

  - Fix range selection with `outsideDaySelectable`: hovering outside-month days no longer changes the visible month;
    hover preview for the end date still updates.

- **Dialog, Drawer, Hover Card, Menu, Popover, Tooltip**: Fix custom trigger elements (via `ids.trigger`) being ignored
  when shared across components — e.g. wrapping a `Popover.Trigger` in a `Tooltip` with the same id no longer breaks
  positioning. Also fix trigger lookups in shadow root.

- **Dialog, Drawer, Popover**: Fix dismissable layers losing their `pointer-events` in Svelte and Vue, where a spread
  update could rewrite the whole `style` attribute and wipe the value.

- **Drawer**
  - Fix controlled drawers snapping back open before the close animation when dismissed by swipe.

  - Fix the indent and indent background snapping into place after the close animation instead of transitioning in sync.

  - Fix `--drawer-swipe-progress` jumping straight to `1` at the start of a dismiss swipe — it now moves smoothly from
    `0` (at rest) to `1` (fully dismissed).

  - Fix the drawer freezing mid-drag on release when its content mounts lazily, which left snap points unmeasured.

- **React 19 Strict Mode**: Fix dialog, drawer, and popover leaving `<body>` uninteractive (`data-scroll-lock`,
  `data-inert`, `overflow: hidden`, `pointer-events: none`) after closing.

- **Number Input**: Fix inconsistent blur behavior when the input is cleared and `min` is greater than `0`.

- **Splitter**
  - Fix clicking a resize trigger not moving focus to it, which prevented arrow keys from resizing the splitter until it
    was tab-focused (notably on Safari).

  - Fix `data-focus` being applied on hover — it now only sets when the trigger is actually focused.

- **Tabs**: Observe the tab list with `ResizeObserver` so the indicator updates when the list resizes without individual
  tab triggers changing size (e.g. responsive grid reflow).

- **Floating Panel**: Re-export additional types (`ResizeTriggerAxis`, `Stage`, `ElementIds`, `IntlTranslations`,
  `AnchorPositionDetails`, `Point`, `Size`) and the `resizeTriggerAxes` constant from `@zag-js/floating-panel`.

- **Dialog**: Fix `useDialog` to correctly unwrap `MaybeRef` props before `cleanProps` so computed/ref props like `id`
  are preserved.

## [5.36.2] - 2026-04-22

### Fixed

- **Field**: Export `FieldItem` component from the top-level package. The component was previously only accessible via
  the `Field.Item` namespace.

- **DownloadTrigger**: Extract the download logic into a `useDownload` hook. The `DownloadTrigger` component now simply
  consumes this hook, making the browser-download behavior reusable outside of the trigger component.

## [5.36.1] - 2026-04-14

### Fixed

- **Popover**: Add `finalFocusEl` and `restoreFocus` props to control focus behavior when the popover closes.
  `finalFocusEl` lets you specify an element to receive focus instead of the trigger, and `restoreFocus` (default
  `true`) controls whether focus returns to the trigger at all.

```jsx
<Popover.Root finalFocusEl={() => myInputRef} restoreFocus={false}>
  ...
</Popover.Root>
```

- **Color Picker**: Fix color value to respect the specified `format` when setting values via props or `setValue`.
  Previously, the internal color object could retain a mismatched format (e.g., RGB when `format` is `hsla`), causing
  inconsistent `value` objects in `onValueChange` callbacks.

- **Date Input**: Fix min/max constraints resetting other segments mid-keystroke. Validation now defers until the
  segment is fully typed or on blur.

- **Date Picker**: Fix `onValueChange` not firing when only time segments change in `CalendarDateTime` or
  `ZonedDateTime` values.

- **Navigation Menu**: Remove aggressive and redundant default `aria-label`.

## [5.36.0] - 2026-04-10

### Added

- Add new `DateInput` component for typing dates with keyboard input.

```jsx
<DateInput.Root>
  <DateInput.Label />
  <DateInput.Control>
    <DateInput.SegmentGroup>
      <DateInput.Segment />
    </DateInput.SegmentGroup>
  </DateInput.Control>
  <DateInput.HiddenInput />
</DateInput.Root>
```

- **Multiple Trigger Support**: No more duplicating a Dialog for every button in a list — render one instance and share
  it across as many triggers as you need. Each trigger gets a `value`, and the component repositions automatically when
  switching between them.

  ```jsx
  <Dialog.Root>
    <Dialog.Trigger value="user-1">Edit Alice</Dialog.Trigger>
    <Dialog.Trigger value="user-2">Edit Bob</Dialog.Trigger>
    {/* one dialog, reused for both */}
  </Dialog.Root>
  ```

  > Supported in Dialog, Drawer, Hover Card, Menu, Popover, and Tooltip.

- **Splitter**: Nest splitters to build grid-like layouts. When a horizontal and vertical splitter meet at an
  intersection, you can drag both directions at once. Use `createRegistry()` to connect the splitter instances.

  ```jsx
  const registry = Splitter.createRegistry()

  <Splitter.Root orientation="horizontal" registry={registry}>
    <Splitter.Panel>
      <Splitter.Root orientation="vertical" registry={registry}>
        ...
      </Splitter.Root>
    </Splitter.Panel>
  </Splitter.Root>
  ```

- **Tags Input**: Add `sanitizeValue` prop to clean up tag values before they're added — trim whitespace, lowercase,
  strip special characters, whatever you need. Defaults to `(v) => v.trim()`.

  ```jsx
  <TagsInput.Root sanitizeValue={(v) => v.trim().toLowerCase()} />
  ```

- **Toast**: Add priority-based queuing. When you've hit the max visible toasts, incoming ones are queued and sorted so
  the most important ones show first.

- **Floating Panel**: Add `initialFocusEl`, `finalFocusEl`, and `restoreFocus` props to control which element gets focus
  when the panel opens or closes.

### Fixed

- **Date Input**: Fix crash where `event.nativeEvent.isComposing` is `undefined`. The composing check now uses a
  framework-agnostic utility that works across all adapters.

- **DatePicker**: Fix keyboard navigation not working in month and year views.

- **Dialog / Drawer**: Avoid setting inline `pointer-events` when modal, letting the dismissable layer manage it
  instead.

- **File Upload**: Automatically reject duplicate files with `FILE_EXISTS` error. Previously, uploading the same file
  twice was silently accepted and deleting one duplicate removed all of them.

- **Menu**: Fix keyboard navigation for nested menus. ArrowRight now correctly opens submenus when using nested
  component patterns. Fix issue where quick diagonal pointer movement toward an open submenu could flash the highlight
  across sibling items you skim past.

- **Splitter**: Fix `onResizeStart` and `onResizeEnd` callbacks to fire for programmatic resizes.

- **Tags Input**: Set `enterKeyHint` to `"done"` on the input element so mobile virtual keyboards show a "Done" button
  that triggers tag addition.

- **Toast**: Restore `role="region"` on the toast group element. The role was previously removed to reduce screen reader
  landmark noise, but this caused an axe `aria-prohibited-attr` violation since `aria-label` is not permitted on a `div`
  without a valid role.

- **Tour**: Fix step navigation events (`next`, `prev`, `setStep`) firing when the tour is inactive, bypassing the
  `start` flow. Fix popper styles not being cleaned up when transitioning from a tooltip step to a dialog step.

- **Tree View**: Add `data-checked` and `data-indeterminate` attributes to item and branch control elements for styling
  based on checked state.

- **Accordion**: Fix missing `data-focus` attribute on `getItemTriggerProps`.

- **Combobox**: Fix VoiceOver not announcing combobox options when navigating with arrow keys. Safari/VoiceOver ignores
  `aria-activedescendant` changes on combobox inputs, so a live region is now used to announce the highlighted item on
  Apple devices.

## [5.35.0] - 2026-03-26

### Added

- **Date Picker**: Improved range picker mode with new data attributes and state properties.
  - Added missing range data attributes (`data-range-start`, `data-range-end`, `data-in-hover-range`,
    `data-hover-range-start`, `data-hover-range-end`) to month and year cell triggers.
  - `TableCellState` now includes `firstInRange`, `lastInRange`, `inHoveredRange`, `firstInHoveredRange`,
    `lastInHoveredRange`, and `outsideRange`.
  - Range boundary dates now announce "Starting range from {date}" and "Range ending at {date}" for better screen reader
    context.
  - Fixed inverted year cell `selectable` state that caused years outside the visible decade or min/max range to appear
    selectable.
  - **Breaking:** `DayTableCellState.formattedDate` removed — use `valueText` instead (inherited from `TableCellState`).

- **Drawer**: Added new anatomy parts and improved swipe gestures.
  - Added `description` anatomy part with `aria-describedby` support on the content element.
  - Added `SwipeArea` part for swipe-to-open gestures from screen edges.
  - Require intentional swipe movement before showing the drawer (no flash on pointer down).
  - Smooth settle animation from release point to fully open position.
  - Added cross-axis scroll preservation to prevent drawer drag when scrolling horizontally.
  - Added initial focus management for non-modal mode.
  - Set `pointer-events: none` on positioner in non-modal mode so the page stays interactive.
  - Fixed swipe-to-dismiss in controlled mode (`open: true` without `onOpenChange` now blocks dismiss).

- **Field**: Added `Field.Item` component and `target` prop on `Field.Root` for multi-control fields (e.g., currency
  select + amount input). Use `Field.Item` with a `value` to scope controls, and `target` to specify which item the
  label should focus when clicked.

- **Interaction**: Added `useInteractionModality` and `useFocusVisible` hooks for tracking user input method (keyboard,
  pointer, virtual) and conditionally showing focus rings.

- **Listbox**: Added `keyboardPriority` to input props to control whether key handling prioritizes text editing or list
  navigation for `Home`/`End` and horizontal arrows in grid collections. Added `highlightFirst`, `highlightLast`,
  `highlightNext`, and `highlightPrevious` to the API for programmatic highlight navigation.

- **Pin Input**: Overhauled deletion, focus management, and added new props.
  - Delete and Backspace now splice values left instead of leaving empty gaps. Deleting "2" from `[1, 2, 3]` yields
    `[1, 3, ""]` — not `[1, "", 3]`.
  - Smarter focus management: Backspace always moves back, click and ArrowRight are clamped to the insertion point,
    same-key skip advances focus, and roving tabIndex treats the entire pin input as a single tab stop.
  - Added Home/End to jump to first slot or last filled slot.
  - Added `enterKeyHint` showing "next" on intermediate slots and "done" on the last.
  - Added `autoSubmit` prop to automatically submit the owning form when all inputs are filled.
  - Added `sanitizeValue` prop to sanitize pasted values before validation (e.g. strip dashes from "1-2-3").

- **Tags Input**: Added `allowDuplicates` prop to allow duplicate tags.

- **Clipboard, Navigation Menu, Popover, Select, Timer, Tree View**: Added `translations` prop for localizing hardcoded
  accessibility labels.

### Fixed

- **Carousel**: Fixed controlled carousel inside dialog jumping or skipping pages. Fixed navigation inside
  CSS-transformed containers (e.g., dialogs with open/close animations). Fixed scroll position drifting when container
  layout shifts (e.g., scrollbar removal).

- **Color Picker**: Fixed vertical slider orientation not preserved on pointer updates.

- **Date Input**: Improved focus management.

- **Dialog**: Improved non-modal mode behavior.
  - Set `pointer-events: none` on positioner in non-modal mode so the page stays interactive.
  - Added initial focus management for non-modal mode (mirrors popover behavior).
  - Fixed `aria-modal` to reflect actual `modal` prop value instead of hardcoded `true`.

- **Floating Panel**: Fixed `open` taking precedence over `defaultOpen` during initialization. Fixed `setPosition` and
  `setSize` to work independently of drag/resize state. Fixed maximize/minimize restore reverting to `(0, 0)` in
  controlled mode. Fixed `Maximum update depth exceeded` when content uses `ResizeObserver` (React). Fixed Escape during
  drag/resize to cancel and revert to original position/size.

- **Focus Trap**: Fixed edge cases in focus trapping.
  - Fixed focus trapping when the content has a single effective tab stop, such as a native radio group.
  - Handle disconnected `initialFocus` nodes more safely.

- **Interact Outside**: Fixed Safari-specific interaction issue.
  - Fixed issue where nested popovers and select within popovers didn't toggle correctly in Safari due to `focusin`
    events racing with pointer interactions.

- **Menu**: Fixed trigger to keep `aria-expanded="false"` when closed.

- **Pin Input**: Fixed crash when typing the same character in a completed pin input.

- **Radio Group, Tabs**: Fixed indicator only animating on value change, not on initial render or resize.

- **Splitter**: Fixed shadow root compatibility.
  - Fixed global cursor styles when splitter is used in a shadow root.

## [5.34.1] - 2026-03-03

### Fixed

- **Carousel**:
  - Fixed issue where carousel inside a Portal (e.g., Dialog) computes incorrect page count due to incomplete DOM layout
    at mount time
  - Keep page and indicators in sync after drag release and scroll settling
  - Handle rapid mixed interactions (drag, wheel, buttons, indicators) more consistently
  - Keep page state valid when `slidesPerPage`, `slidesPerMove`, direction, or orientation change
  - Make `slidesPerMove` progression more predictable

- **Combobox, Listbox, Select**: Improved controlled-mode synchronization and callback/item resolution behavior across
  filtered collections

### Changed

- **Format**: `Format.Time` now accepts `amLabel` and `pmLabel` as separate props instead of the previous `amPmLabels`
  object

## [5.34.0] - 2026-02-27

### Added

- **Format**: Added `Format.Time` for formatting time values and examples for basic, date input, seconds, custom AM/PM
  labels, and locale

### Fixed

- **Build**: Fixed CJS build issues in downstream Zag.js packages

## [5.33.0] - 2026-02-26

### Added

- **Date Picker**: Added non-Gregorian calendar support via `createCalendar` prop (Persian, Buddhist, Islamic, Hebrew,
  and other calendar systems)

  ```vue
  <script setup>
  import { PersianCalendar } from '@internationalized/date'

  function createCalendar(identifier) {
    switch (identifier) {
      case 'persian':
        return new PersianCalendar()
      default:
        throw new Error(`Unsupported calendar: ${identifier}`)
    }
  }
  </script>

  <DatePicker.Root locale="fa-IR" :create-calendar="createCalendar">
    <!-- ... -->
  </DatePicker.Root>
  ```

- **Date Picker**: Added `data-type` attribute to weekend table header and cell

### Fixed

- **Combobox**: Fixed `onValueChange` returning empty `items` array when using controlled value

- **Popover**: Fixed nested popover z-index layering

- **Toast**: Fixed types to ensure `parent`/`index` are exposed as props and `expand`/`collapse` are exposed on the
  store

- **Radio Group, Listbox, Progress, Segment Group**: Fixed group labels rendering orphan label elements; now render as
  `span` per W3C ARIA pattern

## [5.32.0] - 2026-02-21

### Added

- **Locale**: Added `useDateFormatter` hook for localized date formatting using `@internationalized/date`

- **Swap**: Added new `Swap` component for toggling between two visual states with CSS animations using dual presence
  instances

- **Checkbox**: Added `maxSelectedValues` prop to `CheckboxGroup` to limit the number of selected values

- **Drawer**: Replaced `BottomSheet` with new `Drawer` component supporting multi-directional swipe via `swipeDirection`
  prop (`up`, `down`, `left`, `right`), a new `Positioner` part, and `snapToSequentialPoints` option

- **Date Picker**:
  - Added `focus` option to `api.clearValue({ focus?: boolean })`
  - Added `api.setTime(time, index?)` for date-time picker support
  - Added `maxSelectedDates` prop to limit selected dates in `multiple` selection mode
  - Added `api.isMaxSelected` to check if maximum number of dates has been selected
  - Added `openOnClick` prop to open the calendar when clicking the input field
  - Added `showWeekNumbers` support to display ISO 8601 week number column in the day view

- **Popover**: Added `sizeMiddleware` positioning option to optionally disable the size middleware

- **Select**: Added `autoComplete` prop for browser autofill hints

### Fixed

- **useForwardExpose**: Fixed crash when element bound with `forwardRef` does not exist (e.g. conditionally rendered
  with `v-if`)

- **Combobox**:
  - Fixed `aria-selected` being set on highlighted items instead of selected items
  - Fixed `selectedItems` getting out of sync with `value` in controlled mode
  - Fixed item disabled state not accounting for root-level `disabled` prop

- **Date Picker**:
  - Fixed `api.selectToday()` sending incorrect value format
  - Preserve time/timezone when selecting new dates (`CalendarDateTime` and `ZonedDateTime`)
  - Improved focus management in trigger-only mode

- **Dialog**: Fixed non-modal dialog closing on outside click when `modal` is `false`

- **Listbox**: Fixed DOM IDs

- **Number Input**: Fixed `invalid` prop being ignored when value is out of range

- **Popover**: Improved performance by reducing style recalculations when scrolling

- **Select**: Fixed autofill not updating value when hidden select value changes

## [5.31.0] - 2026-02-04

### Added

- **Date Picker**: Added `ValueText` component for displaying selected date value(s) with placeholder support and scoped
  slot for custom formatting

- **Scroll Area**: Added overflow CSS variables (`--scroll-area-overflow-{x,y}-{start,end}`) for scroll fade effects

- **Slider**: Added `thumbCollisionBehavior` prop (`none`, `push`, `swap`)

- **Steps**: Added `isStepValid`, `isStepSkippable`, and `onStepInvalid` for validation support

- **Tags Input**: Added `placeholder` prop (shown only when no tags exist)

- **Tooltip**: Added `data-instant` attribute for instant animations

### Fixed

- **Auto Resize**: Fixed change event not emitted after clearing controlled textarea

- **Color Picker, Combobox, Date Picker, Dialog, Hover Card, Menu, Popover, Select, Tooltip, Tour**: Fixed
  `exitComplete` event not being exposed from root component

- **Date Picker**: Fixed `visibleRangeText` to show correct format based on current view (year/month/day)

- **Dismissable**: Fixed issue where closing a nested dialog/popover would incorrectly close its parent layers

- **Menu**: Fixed glitchy submenu behavior when hovering between trigger items quickly

- **Checkbox**: Fixed individual checkbox props being overridden by `CheckboxGroup`

- **Factory**: Fixed error when first child doesn't exist before merging props

- **Scroll Area**: Fixed `ScrollAreaRootProvider` not binding `rootProps` correctly

- **Collection, Tree View**: Fixed initial focus when first node/branch is disabled

- **Color Picker**: Fixed color not updating when selecting black shades in controlled mode

- **Floating Panel**: Fixed double-click on minimized title bar incorrectly maximizing

- **Image Cropper**: Fixed `reset()` destroying cropper, prop changes not updating instantly, and panning bounds

- **Number Input**: Fixed cursor positioning after clicking label or scrubbing

- **Pagination**: Fixed next trigger not disabled when `count` is `0`

- **Slider**: Fixed thumb drag from edge in `thumbAlignment="contain"` mode

- **Switch**: Fixed `api.toggleChecked()` not working

- **Toast**: Fixed toasts created before state machine connects not showing

- **Tour**: Fixed janky scroll between steps

## [5.30.0] - 2025-12-10

### Added

- **Date Picker**: Added `required` and `invalid` props

- **Number Input**: Added `onValueCommit` callback that fires when the input loses focus or Enter is pressed

- **Pagination**:
  - Added `FirstTrigger` and `LastTrigger` components for navigating to first/last page
  - Added `boundaryCount` parameter for controlling boundary pages (start/end)
  - Implemented balanced pagination algorithm for consistent UI with max 7 elements

- **Radio Group**: Added `invalid` and `required` props with corresponding `data-*` and `aria-*` attributes

- **Tree View**: Added `scrollToIndexFn` prop to enable keyboard navigation in virtualized trees

### Fixed

- **Accordion, Menu**: Fixed issue where querying elements by `aria-controls` attribute could fail when lazy mounting
  the content

- **Color Picker**: Added `role="dialog"` to content and `aria-haspopup="dialog"` to trigger when not inline for better
  accessibility

- **Date Picker**: Fixed issue where date picker input does not update format when locale changes

- **Floating Panel**:
  - Fixed `dir` prop now properly delegated to all panel parts
  - Fixed double-click behavior improvements and to check `event.defaultPrevented` for custom behavior

- **Listbox**:
  - Fixed issue where `data-highlighted` wasn't applied to the first item when using `autoHighlight` with input
    filtering

- **Number Input**:
  - Fixed improved controlled usage sync
  - Fixed issue where input element doesn't sync when `formatOptions` changes dynamically
  - Ensured cursor position is preserved when `Enter` key is pressed and formatting is triggered
  - Fixed cursor jumping to start when value is changed externally via props while user is typing

- **Pagination**: Fixed ellipsis showing when only 1 page gap

- **Rating Group**: Fixed issue where rating group becomes unfocusable via keyboard when value is 0

- **Tooltip**: Fixed tooltip not showing when scrolling with pointer over trigger

### Changed

- **Tree View**: `getVisibleNodes()` now returns `{ node, indexPath }[]` instead of `node[]`

## [5.29.1] - 2025-11-22

### Fixed

- **Fieldset**: Fixed `aria-describedby` resolution to correctly reference helper text and error text IDs, and corrected
  `aria-labelledby` to use legend ID instead of label ID

- **Floating Panel**:
  - Fixed resize trigger issue with `n` axis by explicitly setting `top: 0`
  - Fixed `draggable` and `resizable` options not being respected when set to `false`

- **Presence**: Fixed regression where UNMOUNT transition might not be called consistently

## [5.29.0] - 2025-11-20

### Added

- **Carousel, Color Picker, Combobox, Date Picker, Select**: Added `value` to `OpenChangeDetails` for better context
  when handling open state changes

- **Carousel**: Added support for `autoSize` prop to allow variable width/height slide items

- **Splitter**:
  - Added `Splitter.ResizeTriggerIndicator` to render an indicator when resizing
  - Exported `getLayout` and `getSplitterLayout` functions for calculating splitter panel layouts

- **Toast**: Exposed viewport offset as CSS variables on the toast group element

### Fixed

- **Carousel**:
  - Fixed dragging behavior that stops working after switching browser tabs or scrolling the page
  - Fixed dragging not working after scrolling with mouse wheel when `allowMouseDrag` is enabled

- **Combobox**: Fixed `onHighlightChange` not being invoked when collection is filtered to empty

- **Date Picker**: Fixed issue where the range date picker crashes when typing the end date first and blurring the input
  field multiple times

- **File Upload**: Fixed issue where clicking on non-interactive children inside the dropzone doesn't open the file
  picker

- **Presence**: Fixed a bug where elements get stuck in unmountSuspended state during rapid state updates

- **Radio Group**:
  - Fixed inconsistent application of `data-focus-visible` and `data-focus` attributes

- **Splitter**: Fixed disabled splitter showing resize cursor and allowing dragging

- **Tabs**:
  - Fixed tabs indicator position not updating when inactive tabs change size

- **Tags Input**: Fixed issue where item delete trigger doesn't have `data-*` attached

## [5.28.0] - 2025-11-14

### Added

- **General**: Exported `InteractOutsideEvent`, `FocusOutsideEvent`, and `PointerDownOutsideEvent` types for better type
  safety

- **Carousel**:
  - Added `Carousel.AutoplayIndicator` component for conditionally rendering content based on autoplay state
  - Added `Carousel.ProgressText` component for displaying current page progress (e.g., "1 / 5")

- **Toast**: Exported `ToastOptions` and `ToastStoreProps` types for better type safety

### Changed

- **useListCollection**: Updated `initialItems` to accept `readonly` arrays for better compatibility with immutable data
  patterns.

### Fixed

- **Combobox**:
  - Fixed focus stealing in controlled open mode
  - Removed problematic `aria-hidden` behavior to allow interaction with other page elements

- **Marquee**: Fixed `Marquee.Content` not receiving `data-v-*` attribute for scoped styles when using `v-for` at the
  root level.

## [5.27.1] - 2025-11-02

### Fixed

- **Dialog, Popover**: Improved shadow DOM support for interact outside and focus trap detection

- **Marquee**: Fixed Firefox flicker and added GPU acceleration

- **Dialog**: Fixed layout shift issue when using `scrollbar-gutter: stable` in CSS

- **Slider**: Fixed `onValueChangeEnd` callback not triggering for programmatic value changes

## [5.27.0] - 2025-11-01

### Added

- **Marquee** [New]: Initial release of marquee component for continuously scrolling content

### Fixed

- **Angle Slider**: Resolved an issue where dragging the thumb from non-center positions caused unexpected value jumps.
  The thumb now maintains consistent positioning relative to the initial click point.

- **Slider**: Fixed a problem where the thumb offset shifted dynamically during dragging, resulting in value jumps. The
  offset now remains constant from the pointer throughout the drag operation.

- **Dialog**: Fix issue where `Dialog.Backdrop` does not respect exit animations when closing. The backdrop now properly
  uses the presence composable to enable CSS transitions and animations on close.

- **Bottom Sheet**: Fix issue where `BottomSheet.Backdrop` does not respect exit animations when closing.

- **Tour**: Fix issue where `Tour.Backdrop` does not respect exit animations when closing.

- **Tabs**: Fix issue where `Tab.Content` does not respect exit animations when switching tabs.

- **Date Picker**: Resolved a crash in the range date picker occurring when users typed the end date first by
  implementing `null`/`undefined` checks for date property access.

- **Radio Group**: Reverted to `offsetLeft`/`offsetTop` calculations to restore correct indicator positioning within
  scrollable container contexts.

- **Tour**:
  - Corrected improper effect cleanup procedures
  - Fixed wait step functionality
  - Added step validation on mount to verify configuration validity

## [5.26.2] - 2025-10-18

### Fixed

- **Angle Slider**: Fix accessibility violation where the slider thumb element lacked an accessible name. The thumb now
  supports `aria-label` and `aria-labelledby` props, and automatically falls back to the label element's ID for proper
  ARIA labeling.

- **Select**: Fix accessibility violation where the required state was not set correctly to on the trigger.

- **Tags Input**: Fix issue where entering a custom tag with combobox integration required pressing `Enter` twice. The
  tags-input now correctly handles custom values when the combobox has no highlighted item (`aria-activedescendant` is
  empty), allowing the tag to be added on the first `Enter` press.

## [5.26.1] - 2025-10-15

### Fixed

- **Checkbox**
  - Fix issue where setting initial checked state to `indeterminate` doesn't work
  - Ensure `api.checkedState` returns the correct checked state (`boolean | "indeterminate"`)

- **Collapsible**: Fix issue where `dir` prop value was hardcoded to `ltr` instead of using the provided value

- **Combobox**: Fix issue where controlled single-select combobox does not propagate its initial value to `inputValue`

- **Listbox**: Fix issue where pressing Enter key when no highlighted item still calls `event.preventDefault()`

- **Radio Group**: Refactor to use `getBoundingClientRect()` for precise indicator positioning

- **Slider**
  - Fix issue where slider could stop abruptly when scrubbing thumb
  - Fix issue where range slider thumbs become stuck when dragged to the same position without `minStepsBetweenThumbs`

- **Tabs**: Refactor to use `getBoundingClientRect()` for precise indicator positioning

- **Tags Input**: Fix issue where `maxLength` doesn't apply to the edit input as well

## [5.26.0] - 2025-10-08

### Added

- **Collapsible**: Add support for `collapsedHeight` and `collapsedWidth` props to control the dimensions of the
  collapsible content when in its collapsed state.

- **Focus Trap**: Allow elements referenced by `aria-controls` to be included in the trap scope. This makes it possible
  for menus, popovers, etc. to be portalled and work correctly.

- **Pagination**: Add `getPageUrl` prop for generating `href` attributes when using pagination as links.

```ts
const service = useMachine(pagination.machine, {
  type: 'link',
  getPageUrl: ({ page, pageSize }) => `/products?page=${page}&size=${pageSize}`,
})
```

- **Select**: Add `SelectRootComponentProps` type export for better component type composition.

- **Listbox**: Add `ListboxRootComponentProps` type export for better component type composition.

- **Combobox**: Add `ComboboxRootComponentProps` type export for better component type composition.

- **TreeView**:
  - Add `TreeViewRootComponentProps` type export for better component type composition.
  - (Experimental) Add support for node renaming functionality:
    - Add `TreeViewNodeRenameInput` component for inline node label editing
    - Add `canRename` prop to control which nodes can be renamed
    - Add `renameStart`, `beforeRename`, and `renameComplete` event emitters for rename lifecycle
    - Add `CheckedChangeDetails`, `LoadChildrenErrorDetails`, `RenameStartDetails`, and `RenameCompleteDetails` type
      exports

### Fixed

- **Scroll Area**: Fix RTL horizontal scrollbar positioning on Safari

- **Slider**: Fix issue where slider continues dragging when disabled during drag operation.

- **Switch**: Fix issue where `data-active` is inconsistently applied when `disabled` state changes at runtime

## [5.25.1] - 2025-09-27

### Fixed

- **Date Picker**
  - Fix issue where year range picker doesn't show the hovered range
  - Fix issue where quarter presets returns incorrect date

- **FormatByte**: Add support for `unitSystem` property to allow changing between decimal (1000 bytes) and binary (1024
  bytes) systems.

- **Number Input**: When `formatOptions` is used (like `style: "currency"`), the cursor would jump to the end of the
  input when typing in the middle. The cursor now maintains its relative position during formatting changes.

- **Pin Input**: Fix issue where using the keyboard shortcuts `Cmd+Backspace` and `Cmd+Delete` to delete text in pin
  inputs would insert "undefined" instead of clearing the field.

- **Scroll Area**: Fix issue where resize tracking was not observing the root element, which caused the scrollbar to not
  update when the root element's size changed.

## [5.25.0] - 2025-09-16

### Added

- Added `mergeProps` utility for combining multiple props objects with proper event handler and className merging.

- Added `createContext` utility for creating typed React contexts with improved DX.

```tsx
import { createContext } from '@ark-ui/solid/utils'
```

## [5.24.1] - 2025-09-14

### Fixed

- **General**: Fix issue where `mergeProps` throws when `props` is `undefined` or `null`

## [5.24.0] - 2025-09-14

### Removed

- **TimePicker**: The TimePicker component has been removed from this release. This component was never part of the
  public API and was considered experimental. It had significant bugs and usability issues across all frameworks and
  locales, making it unsuitable for production use.

  **Migration**: We recommend building a custom time picker using the Select component for simple use cases, or
  implementing a time grid pattern for more complex scenarios.

### Added

- **Combobox**: Add `alwaysSubmitOnEnter` prop to allow bypassing the default two-step behavior (Enter to close
  combobox, then Enter to submit form) and instead submit the form immediately on Enter press. This is useful for
  single-field autocomplete forms where Enter should submit the form directly.

- **Dismissable**: Add support for layer types in dismissable layer stack. Layers can now be categorized as `dialog`,
  `popover`, `menu`, or `listbox`. This enables:
  - `data-nested` attribute on nested layers of the same type
  - `data-has-nested` attribute on parent layers with nested children of the same type
  - `--nested-layer-count` CSS variable indicating the number of nested layers of the same type

### Changed

- **Hover Card**: Change default delay values for hover card to improve accessibility.
  - `openDelay`: from `700ms` to `600ms`

- **Tooltip**: Change default delay values for tooltip to improve accessibility.
  [Learn more](https://www.nngroup.com/articles/timing-exposing-content)
  - `openDelay`: from `1000ms` to `400ms`
  - `closeDelay`: from `500ms` to `150ms`

### Fixed

- **Editable**: Allow text selection in editable preview when `autoResize` is enabled

  Previously, when `autoResize` was set to `true`, the preview element had `userSelect: "none"` applied, preventing
  users from selecting text. This has been fixed by removing the `userSelect` style property.

- **File Upload**: Fix regression where clicking the trigger doesn't open the file picker when used within the dropzone

- **Menu**:
  - Fix issue where keyboard activation of menu items with `target="_blank"` would open two tabs
  - Fix issue where hovering a partially visible item with pointer causes it to scroll into view

- **Tabs**: Fix issue where `ids` for `item` and `content` could not be customized

- **Toast**: Allow creating a toast store without any arguments

## [5.23.0] - 2025-09-08

### Added

- **Field**: Add `data-required` attribute to `Field.Label`

- **Select, Combobox, Listbox, TreeView**: Export `RootComponent` and `RootProviderComponent` types which are useful
  when building compositions that wrap the `Root` and `RootProvider` components and you still want type-safety for the
  collection.

### Fixed

- **Menu**: Fix `Menu.ItemText` not working inside `Menu.TriggerItem`

## [5.22.0] - 2025-08-28

### Added

- **Combobox**: Add `ComboboxEmpty` component to display content when the combobox has no items

- **Listbox**: Add `ListboxEmpty` component to display content when the listbox has no items

- **Hover Card**: Add support for `disabled` prop

### Fixed

- **Collection**: Fix issue where disabled items could be reached via typeahead

- **Color Picker**: Fix issue where color picker was not working correctly in RTL mode

- **Date Picker**: Fix issue where datepicker doesn't revert to a valid value when the input value exceeds the min/max
  and blurred

- **Dismissable**: Expose `onRequestDismiss` custom event handler for event a parent layer requests the child layer to
  dismiss. If prevented via `event.preventDefault()`, the child layer will not dismiss when the parent layer is
  dismissed.

- **Number Input**
  - Omit the input `pattern` when `formatOptions` is provided. This prevents native pattern validation from conflicting
    with formatted values (e.g., currency or percent).
  - Handle empty values consistently across all format options.
  - Add `data-scrubbing` attribute to the number input parts.

- **Tags Input**: Fix issue where highlighted item doesn't clear when tabbing out of the input to an external button
  within the `control` part.

- **Tooltip**
  - Set `closeOnPointerdown` to `false` when `closeOnClick` is set to `false`
  - Reduce bundle size by replacing `@zag-js/store` dependency with a lightweight store implementation.

## [5.21.0] - 2025-08-24

### Added

- **Composables**: Add `useAsyncList` and `useCollator` composables for managing asynchronous list operations and
  locale-aware string comparison

- **Toast**: Export type definitions `ToastActionOptions`, `ToastPlacement`, `ToastPromiseOptions`, `ToastStatus`,
  `ToastStatusChangeDetails`, and `ToastType`

### Changed

- **Fieldset**
  - Update Legend component to render as `div` instead of `legend` element for improved styling flexibility
  - Add `aria-labelledby` attribute to fieldset root for better accessibility by linking to legend

### Fixed

- **Date Picker**
  - Clear hovered range state after completing range selection instead of waiting for pointer to leave the calendar
    area.
  - Fix issue where month and year select labels don't update correctly when using `min`/`max` constraints.
  - Expose `disabled` on `api.getMonths()` and `api.getYears()` results to indicate options out of range for current
    constraints.

- **Listbox**
  - Fix issue where first enabled item should be highlighted by default when listbox receives focus and no item is
    currently highlighted.
  - Add `getElement` to `scrollToIndexFn` details
  - Track collection changes and clear `highlightedValue` if the item is no longer in the collection.

- **ScrollArea**
  - Avoid detecting hover state from portalled descendants.
  - Add `data-dragging` attribute to scroll area parts.

- **Select**: Add `getElement` to `scrollToIndexFn` details

- **Combobox**: Add `getElement` to `scrollToIndexFn` details

## [5.20.0] - 2025-08-20

### Added

- **Highlight Word**: Add `exactMatch` option that enables whole-word matching using regex word boundaries.

### Fixed

- **Menu**: Fix context menu repositioning logic

- **Scroll Area**: Add `data-hover` to scroll area

## [5.19.0] - 2025-08-18

### Added

- **ScrollArea [NEW]**: Add support for new scroll area component.

### Fixed

- **ListCollection**
  - Avoid recomputing groups on every call to `at()` and `indexOf()`
  - Fixed bug in `find()` method (was checking `!= null` instead of `!== -1`)

- **GridCollection**: Avoid recomputing rows on every call to `getRows()`

- **Menu**
  - Add `data-state` attribute for context menu trigger
  - Fix context menu positioning bug where reopening at the same coordinates fails to reposition

## [5.18.4] - 2025-08-14

### Fixed

- **Listbox**: Add support for navigating grid collections

- **Carousel**:
  - Fix an issue where the carousel would not update when `slideCount` or `autoplay` props change.
  - Fix an issue where `loop: false` was ignored when using autoplay. Now, the carousel will stop when it gets to the
    last slide.

- **Date Picker**: Expose `data-inline` attribute on Content part to enable distinct styling for inline date pickers
  versus popover date pickers.

- **Menu**: Fix issue where `onCheckedChange` could be called twice on checkbox or radio item

- **Radio Group**: Fixed issue where arrow key navigation doesn't apply `data-focus-visible` on the newly focused item.

- **TagsInput**: Export `InputValueChangeDetails` type

- **Field**: Fix issue where `asChild` prop is not being applied to the input and select components, leading to
  hydration mismatch.

### Changed

- **Async List**: Improve type inference for descriptors

- **Framework Components**: Improve runtime performance of components

## [5.18.3] - 2025-08-01

### Fixed

- **Carousel**: Fix issue where controlled carousel ignores last slide

## [5.18.2] - 2025-07-26

### Fixed

- **Dialog**
  - Sync content `--layer-index` with positioner and backdrop
  - Decouple `trapFocus` from `modal` so it's possible to set `modal=false` and `trapFocus=true`

## [5.18.1] - 2025-07-23

### Fixed

- **Menu**: Fixed hydration issue when rendering `Menu.Separator`

- **Date Picker**: Fixed issue where hovered range was connect to selected values, when it shouldn't

- **Tree View**: Fixed issue where tree view doesn't scroll into view when content overflows.

## [5.18.0] - 2025-07-22

### Added

- **Collection**: Add `useListSelection` composable for managing collection item selection with support for
  single/multiple selection modes

  ```vue
  <script setup>
  const collection = createListCollection({ items: ['React', 'Vue', 'Angular'] })
  const selection = useListSelection({ collection })

  // Check if item is selected
  const isSelected = selection.isSelected('Vue')

  // Select/deselect items
  selection.select('Vue')
  selection.toggle('Angular')
  </script>
  ```

- **File Upload**: Add support for `v-model:acceptedFiles` and `defaultAcceptedFiles` to programmatically control the
  accepted files

- **Signature Pad**: Add support for `v-model:paths` and `defaultPaths` to programmatically control the paths

- **Date Picker**: Added hover range preview support for date picker range selection. Added `inHoveredRange`,
  `firstInHoveredRange`, and `lastInHoveredRange` properties to `DayTableCellState` with corresponding data attributes
  `data-in-hover-range`, `data-hover-range-start`, and `data-hover-range-end`.

  Hover range states are only active when not overlapping with actual selected range, enabling distinct styling for
  hover preview vs actual selection in range mode.

### Fixed

- **Date Picker**: Fix date comparison issues when time components are involved. This resolves critical issues with date
  comparison operations when different date types (`CalendarDate`, `CalendarDateTime`, `ZonedDateTime`) are mixed,
  particularly in scenarios involving time components.

## [5.17.0] - 2025-07-18

### Added

- **Checkbox**: Add `CheckboxGroupProvider` component for external checkbox group state management

### Fixed

- **Carousel**: Fix issue where full page carousel could trap scrolling

- **ListCollection**: Export `UseListCollectionReturn` type

- **TreeCollection**: Fix issue where the `filter` method completely deletes the children key from the node when there
  are no matching children

- **Number Input**: Fix issue where default pattern does not allow negative numbers with decimal point

- **File Upload**
  - Export `FileError`, `FileMimeType`, and `FileRejection` types
  - Fix issue where calling `api.setFiles` invokes validation with incorrect `acceptedFiles`
  - Fix issue where the browser might not be able to infer the mime type of a file due to limitations, drag source or
    security restrictions. As a fallback in the file validation logic, we now infer the mime type from the file
    extension.

## [5.16.1] - 2025-07-05

### Fixed

- **Combobox**
  - Expose `reason` to `onOpenChange` and `onInputValueChange` callbacks
  - Expose `api.clearHighlightedValue` function to clear highlighted value

- **Date Picker**
  - Fix issue where datepicker errors when setting `selectionMode=range` and `minView=year`
  - Fix issue where `focusedValue` could not be fully controlled

- **Toast**: Fix issue where toast `title` or `description` could not accept VNodes.

- **Listbox**: Select highlighted item only if it exists in the collection

- **Progress**: Improve `valueAsString` formatting

- **Select**
  - Select highlighted item only if it exists in the collection
  - Expose `api.clearHighlightedValue` function to clear highlighted value

- **Tour**: Fix an issue where the `goto` function in `StepActionMap` doesn't work when passing step IDs (string)

- **Tree View**: Expose `id` in the tree node state

## [5.16.0] - 2025-07-01

### Added

- **Color Picker**: Add support for `inline` prop to render color picker inline

- **Date Picker**: Add support for `inline` prop to render the date calendar inline

### Fixed

- **Color Picker**: Auto-prefix Hex values with `#` if missing when using the `hex` channel input

- **Menu**: Fix interaction outside detection for focusable context trigger

- **Tree View**: Improve support for rendering tree items as links

## [5.15.3] - 2025-06-27

### Fixed

- **Combobox, Select, Listbox**: Fix issue where rehydrating `defaultValue` or `value` after fetching items doesn't
  update the `valueAsString`

## [5.15.2] - 2025-06-26

### Fixed

- **General**: Fix issue where some Zag packages were not included in the package.json `dependencies` and
  `devDependencies`. This causes import errors when using the `@ark-ui/vue` package.

- **Date Picker**: Fix issue with keyboard selection where setting unavailable date causes month view to behave
  differently from clicking with mouse

- **Toast**: Fix issue where app crashes when `toaster.promise` is called without loading option. The `loading` option
  is now required. A warning will be logged if it is not provided

- **Tree View**
  - Fix issue where clicking a branch with indeterminate state doesn't check its child nodes
  - Remove `aria-busy` attribute from branch trigger when not loading children
  - Expose node details in `onExpandChange`, `onSelectionChange` and `onFocusChange`

- **Angle Slider**: Fix issue where scrubbing doesn't feel smooth on touch devices

- **Timer**:
  - Fix issue where timer could continue beyond `targetMs` when window is not visible
  - Add validation to ensure `startMs` and `targetMs` are configured correctly
  - Fix `progressPercent` calculation for countdown timers

## [5.15.1] - 2025-06-23

### Fixed

- **Listbox**: Fix issue where `Listbox.ItemContext` was not exported

## [5.15.0] - 2025-06-23

### Added

- **Tree View**
  - Add support for checkbox state for checkbox trees via `defaultCheckedValue`, `checkedValue`, `onCheckedChange` props
  - Add callback for when `loadChildren` fails via `onLoadChildrenError` prop

### Fixed

- **Progress**
  - Fix issue where setting orientation to `vertical` don't work
  - Fix issue where setting `defaultValue` to `null` doesn't show indeterminate state

## [5.14.2] - 2025-06-19

### Fixed

- **General**: Ensure pointerdown or click event handlers only execute when the main button is clicked

- **Tree View**: Exported `TreeViewNodeState` and `TreeViewNodeProps` types from `@zag-js/tree-view`

### Changed

- **Collection**: Improve the APIs around `tree.flatten(...)` and `flattenedToTree` to ensure the original node
  properties are preserved.

  > Previously, `tree.flatten()` would return an array of objects with `value` and `label` stripping out the original
  > node properties.

  ```ts
  const tree = new TreeCollection({
    rootNode: {
      value: 'ROOT',
      children: [{ value: 'child1' }, { value: 'child2' }],
    },
  })

  const flattened = tree.flatten()
  const reconstructed = flattenedToTree(flattened)

  console.log(reconstructed.rootNode)

  // {
  //   value: "ROOT",
  //   children: [{ value: "child1" }, { value: "child2" }],
  // }
  ```

## [5.14.1] - 2025-06-17

### Fixed

- **Popover**: Fixed issue where `onOpenChange` could be called twice when controlled

- **File Utils**: Improved `downloadFile` function to handle webview scenarios

- **Toast**: Fixed issue where toast's CSS variables don't apply correctly

- **Combobox**:
  - Fixed issue where `onInputValueChange` could be called twice when selecting an item
  - Fixed issue where combobox with `allowCustomValue: true` used within in a form requires two enter keypress to submit

## [5.14.0] - 2025-06-10

### Added

- **Editable**: Added support for `activationMode=none`

- **Collection**
  - Exposed `copy` method
  - Added support for `getParentNodes` to accept a value or index path

### Fixed

- **Collection**: Fixed issue where entrypoint `@ark-ui/vue/collection` was not working as expected

- **Carousel**: Fixed issue where carousel crashes when `slidesPerPage` is 0

- **File Upload**: Prevented `undefined` in `acceptedFiles` when no files accepted

- **Select**: Fixed issue where highlighted item could be cleared when navigating up/down the list with keyboard

- **Tabs**: Fixed issue where tabs with links should not trigger tab change upon cmd/middle click

- **Menu**: Fixed issue where `Menu.ItemText` could not be used with `Menu.Item`

## [5.13.0] - 2025-06-07

### Added

- **Collection**: Add new `useListCollection` hook to create a dynamic list collection.

### Fixed

- **Progress**: Export `ProgressValueChangeDetails` and `ProgressValueTranslationDetails` types from `@zag-js/progress`

## [5.12.0] - 2025-06-05

### Added

- **Tree View**: Add support for lazy loading node children. To use this, you need to provide:
  - `loadChildren` is a function that is used to load the children of a node.
  - `onLoadChildrenComplete` is a callback that is called when the children of a node are loaded. Used to update the
    tree collection.
  - Add `childrenCount` to the node object to indicate the number of children.

### Fixed

- **Slider**
  - Fixed issue where `Shift` + `ArrowRight` set value to `0` instead of `max` when step is too large (e.g. `20`)
  - Fixed issue where `onValueChangeEnd` doesn't return the latest value when dragging very fast

## [5.11.0] - 2025-05-30

### Added

- **File Upload**: Added support for transforming uploaded files via `transformFiles` context property.

### Fixed

- **Slider**: Fixed issue where `minStepsBetweenThumbs` isn't computed correctly when interacting with pointer or
  keyboard.

## [5.10.0] - 2025-05-29

### Added

- **[NEW] Password Input**: Added `PasswordInput` component for collecting secure text inputs.

```tsx
import { PasswordInput } from '@ark-ui/vue/password-input'
import { EyeIcon, EyeOffIcon } from 'lucide-vue-next'

export const Basic = () => (
  <PasswordInput.Root>
    <PasswordInput.Label>Password</PasswordInput.Label>
    <PasswordInput.Control>
      <PasswordInput.Input />
      <PasswordInput.VisibilityTrigger>
        <PasswordInput.Indicator fallback={<EyeOffIcon />}>
          <EyeIcon />
        </PasswordInput.Indicator>
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Control>
  </PasswordInput.Root>
)
```

- **Select**: Added `onSelect` callback that gets fired when an item is selected via keyboard/mouse.

### Fixed

- **Color Picker**: Fixed issue where value change end event is invoked when committing via an input.

- **Toast**: Fixed issue where calling `toast.remove()` without an id shows a TypeScript error.

- **Field**: Fixed issue where helper text and error text could not be detected in shadow DOM environments.

## [5.9.2] - 2025-05-24

### Fixed

- **Collection**: Export `CollectionOptions`, `TreeCollectionOptions`, `GridCollectionOptions` types.

- **Carousel**
  - Fix issue where focusing on carousel region and navigating with keyboard doesn't work as expected
  - Fix issue when `allowMouseDrag` is set where carousel no longer snaps after mouse interaction

- **Combobox**: Fix issue where `onInputValueChange` doesn't get called when `autoFocus` is set to `true`

- **Slider**: Fix issue where slider could throw a error when rendered in an popover or dialog

- **Tour**: Fix issue where calling `api.start(<id>)` with a step id doesn't work as expected

- **Menu**: Fix issue where `Menu.Item` throws a `document is not defined` error when used in a Nuxt app.

## [5.9.1] - 2025-05-12

### Fixed

- **Combobox**
  - Fixed issue where `focusable` prop was not being applied to the trigger element.
  - Fixed issue where combobox doesn't work for items rendered as links.

- **Collection**: Fix issue where `getNextValue` and `getPreviousValue` doesn't work as expected when `groupBy` is used.

## [5.9.0] - 2025-05-05

### Added

- **Locale**: Added `useFilter` composable to filter data based on the current locale.

- **Format**: Added `FormatRelativeTime` component for formatting relative time.

## [5.8.0] - 2025-05-01

### Added

- **Date Picker**: Added support for `outsideDaySelectable` prop to allow selecting days outside the current month (on
  the same visible date range)

## [5.7.0] - 2025-04-25

### Added

- **[NEW] Listbox**: Introduced the `Listbox` component for selecting a single or multiple items from a list. See the
  [documentation](https://ark-ui.com/docs/components/listbox) for details.

- Improved support for grouping collection items. Check the `Listbox`, `Select` or `Combobox` documentation for more
  details.

### Changed

- Added `package.json` to `exports` for improved compatibility with tools like Vite.

## [5.6.0] - 2025-04-15

### Added

- **[NEW] AngleSlider**: Introduced the `AngleSlider` component for selecting an angle. See the
  [documentation](https://ark-ui.com/docs/components/angle-slider) for details.

- **[NEW] FloatingPanel**: Introduced the `FloatingPanel` component for creating floating windows. See the
  [documentation](https://ark-ui.com/docs/components/floating-panel) for details.

- **Toast**: Added toast queuing when the max limit is reached:
  - New toasts were queued instead of dropped
  - Queued toasts were shown when space became available
  - Queue cleared when all toasts were removed

- **Combobox**:
  - Fallbacked to the trigger element as the positioning anchor
  - Added `data-empty` attribute to indicate an empty listbox or content

### Fixed

- **CheckboxGroup**: Fixed issue where `v-model` doesn't work as expected.

## [5.5.0] - 2025-04-05

### Added

- **Presence**: Added support for skipping the initial animation when the component is mounted. This can be used in all
  disclosure components (e.g., `Dialog`, `DatePicker`, `Menu` etc).

### Fixed

- **Tabs**: Fixed issue where tabs indicator animation behaves inconsistently.

- **Date Picker**
  - Fixed issue where datepicker throws error when navigating month view.
  - Fixed issue where range selection doesn't reset correctly when clicking the same start date.

- **Disclosure Components**
  - Fixed issue where pointerdown outside doesn't work consistently on mobile devices.
  - Improved pointerdown outside click detection in shadow DOM environments.

## [5.4.0] - 2025-03-28

### Added

- **Slider**
  - Add support for `origin: end` to align the thumb to the end of the track.
  - Expose `thumbSize` as CSS variables in the root element. Can be useful for styling the slider.

- **Menu**
  - Added `select` emit event to the `Menu.Item` component.

### Fixed

- Ensured each component's state machine starts before processing events.

- **HoverCard, ColorPicker**: Added missing `tabIndex` for better dialog support.

- **Menu**: Assigned unique IDs to menu items to improve accessibility and HTML validation.

- **Field**: Fixed `Textarea` to use `ark.textarea`, ensuring support for the `asChild` prop.

## [5.3.0] - 2025-03-24

### Added

- **Collapsible**: Added an `Indicator` part to display whether the collapsible was open or closed.

- **ColorPicker**: Added support for formatting the `ValueText` component.

```tsx
<ColorPicker.ValueText format="hex" /> // #ff0000
```

### Fixed

- **Combobox**: Fixed an issue where `onOpenChange` was called with the same `open` value.

- **Splitter**: Fixed an issue where `onResizeStart` and `onResizeEnd` callbacks weren't triggered during keyboard
  interactions.

## [5.2.0] - 2025-03-22

### Added

- **[NEW] DownloadTrigger**: Added Component for downloading a blob or file, whether retrieved synchronously or
  asynchronously.

```tsx
import { DownloadTrigger } from '@ark-ui/react/download-trigger'

export const DownloadImage = () => {
  async function fetchImage() {
    const response = await fetch('https://picsum.photos/200/300')
    return response.blob()
  }

  return (
    <DownloadTrigger data={fetchImage} fileName="avatar.jpeg" mimeType="image/jpeg">
      Download Image
    </DownloadTrigger>
  )
}
```

### Changed

- **NumberInput**: Set the default step to `0.01` when `formatOptions.style` was set to `percent`.

- **[Breaking] Splitter**: Redesigned splitter machine to support more use cases and improve DX. Check out the
  [Splitter](https://ark-ui.com/docs/components/splitter) documentation for more details.

### Fixed

- **Toast**: Fixed issue where setting `offsets` to `undefined` caused the machine to throw.

- **Select**: Fixed issue where select `valueAsString` lost reactivity.

## [5.1.1] - 2025-03-17

### Fixed

- **Field**: Exported the missing `useField` hook.

- **NumberInput**: `onValueChange` correctly received `valueAsNumber`.

- **Slider**: Thumbs initialized correctly when `min` was set to a non-zero value.

## [5.1.0] - 2025-03-11

### Added

- Implemented support for reactive props in `use-*.ts` functions.

```tsx
const value = ref(['React'])

const accordionProps = computed<UseAccordionProps>(() => ({
  multiple: true,
  value: value.value,
  onValueChange: (e) => (value.value = e.value),
}))

const accordion = useAccordion(accordionProps)
```

### Fixed

- **Checkbox**: `data-invalid` is no longer set when `invalid` is `false`.

- **Combobox**: Fixed unexpected cursor movement when editing input.

- **PinInput**: OTP SMS autofill now works as expected.

- **RatingGroup**: Fixed incorrect focus placement on the label.

- **TagsInput**: Improved caret detection to prevent unintended tag removal.

- **Timer**
  - Fixed slowdown when switching tabs/windows.
  - Changed default `interval` from `250` to `1000`.

## [5.0.2] - 2025-03-06

### Fixed

- **Steps**: Fixed issue where `Steps.X` namespace was not exported.

## [5.0.1] - 2025-03-06

Ark UI just got a major performance boost! 🚀

### What’s new in v5?

- **Blazing-fast performance** – Every component runs smoother and renders faster.

- **Smaller bundle size** – Leaner components and adapters for a more efficient build.

We made this happen by using Vue's native reactive primitives instead of external stores.

In our stress tests with **10,000 components**, Ark v5 delivered **1.5x–4x** better performance across the board.

### A quick note on tests

Most component updates are non-breaking, but due to this change, some tests may need adjustments. For example:

```jsx
// Before
it('should open by default', () => {
  render(ComponentUnderTest, {
    props: {
      defaultOpen: true,
    },
  })
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

// After
it('should open by default', async () => {
  render(ComponentUnderTest, {
    props: {
      defaultOpen: true,
    },
  })
  expect(await screen.findByRole('dialog')).toBeInTheDocument()
})
```

#### Added

- **Carousel**: ⚠️ Breaking change: Added required prop `slideCount` to `Carousel.Root` component.

- **Clipboard**: Added `onValueChange` and `defaultValue` props.

- **ColorPicker**: Added `defaultFormat` prop.

- **Combobox**: Added `defaultHighlightedValue` and `defaultInputValue` props.

- **DatePicker**: Added `defaultFocusedValue` prop, `getViewProps`, and `visibleRangeText`.

- **HoverCard**: Expanded interaction handlers.

- **Menu**: Added `defaultHighlightedValue` prop.

- **Pagination**: Added `defaultPageSize` prop.

- **PinInput**: Added `count` prop for better SSR aria-label.

- **Progress**: Added `locale` and `formatOptions` props.

- **QrCode**: Added `pixelSize` prop.

- **Select**: Added `defaultHighlightedValue` prop.

- **TagsInput**: Added `defaultInputValue` prop.

- **Toggle**: Reintroduced toggle machine.

#### Fixed

- **Accordion**: Fixed issue in Safari where clicking triggers didn't show content.

- **Avatar**: Fixed `api.setSrc` not working.

- **Carousel**: Fixed pagination sync and initial page issues.

- **File Upload**: Fixed drag-and-drop when `directory: true`.

- **Menu**: Fixed context menu positioning not updating on right-click.

- **Number Input**: Fixed `value` prop not being consumed.

- **Pin Input**: Fixed focus warnings and editing issues.

- **Progress**: Allowed more precise (decimal) values.

- **Radio Group, Switch**: Improved focus behavior in Safari.

- **Select**: Fixed regression where `multiple: true` didn't work.

- **Steps**: Ensured ARIA attributes use valid values and wrapped `<li>` elements correctly within `<ul>` or `<ol>`.

- **Textarea**: Fixed `ResizeObserver` warning.

- **Timer**: Fixed stopping issue when switching tabs; resolved issue where `action` prop was passed to `ActionTrigger`.

- **Toast**: Fixed keyboard navigation skipping close button.

- **Toggle Group**: Fixed `data-focus` not being removed on blur.
