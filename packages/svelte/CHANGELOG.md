# @ark-ui/svelte

## [6.0.0-next.1] - 2026-12-03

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
- Render the same element for every part across frameworks.
  - `AngleSlider.Marker` renders `span` instead of `div` in React, Solid and Vue, matching `Slider.Marker`.
  - `AngleSlider.ValueText` renders `span` instead of `div` in React and Solid, matching every other `ValueText`.
  - `Listbox.ItemText` renders `span` instead of `div` in React, Solid and Vue, matching `Select.ItemText` and
    `Combobox.ItemText`.
  - `Popover.Title` renders `h2` instead of `div` in React, Solid and Vue, matching Svelte and `Dialog.Title`, so screen
    reader users can reach it with heading navigation. Without a CSS reset it picks up the browser's default heading
    margins and font size. Use `render` for a different heading level. Styles that relied on the `span` parts being
    block-level need an explicit `display`.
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

### Added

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
  <Meter.Root defaultValue={24}>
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
- Add the `NumberFlow` component, which animates a number by rolling each digit to its new value.
  ```tsx
  <NumberFlow.Root value={price} formatOptions={{ style: 'currency', currency: 'USD' }}>
    <NumberFlow.Segments />
    <NumberFlow.HiddenValueText />
  </NumberFlow.Root>
  ```
  Formatting goes through `Intl.NumberFormat`, including currency, percent, compact notation, and non-Latin numeral
  systems. Digits can roll along their shortest path, in the direction of the change (`trend`), or through every value
  in between (`continuous`), with configurable `spinTiming`, `transformTiming`, and `stagger`. The number snaps instead
  of rolling when the user prefers reduced motion, and `live` announces the settled value to screen readers. Use
  `Segments` for the default rendering, or compose `Digit`, `DigitTrack`, `DigitCell`, and `Symbol` to style individual
  digits and symbols.
- **Select**: Add `Select.HiddenInput`, which submits the value through hidden inputs instead of a hidden `<select>`.
  Use it for large or virtualized collections, where `Select.HiddenSelect` would render an `<option>` per item.

### Fixed

- `asChild` is no longer marked deprecated. It stays supported alongside `render`, matching the web package's `as-child`
  attribute. Use `render` when you need the part's state.
- **Field**: Fixed helper and error text not being announced on the focused element of Select, TagsInput, ColorPicker,
  FileUpload, SignaturePad, RatingGroup and PinInput. `PinInput.Control` now renders as a labelled group.
- **FileUpload**: Fixed `Field.Root readOnly` not making the file upload read-only.
- **FileUpload**: Fixed `FileUpload.ItemPreviewImage` revoking its blob URL on every re-render, which caused
  intermittent `ERR_FILE_NOT_FOUND` requests. The URL is now recreated only when the file changes.
- **Menu**: Forward `value` on `Menu.ContextTrigger` the same way `Menu.Trigger` does.
- Fix part types that named a different element than the one the part renders.
  - React: the refs of `Clipboard.ValueText`, `ColorPicker.ValueText`, `Combobox.ItemText`, `Select.ItemText` and
    `Slider.ValueText` are now `HTMLSpanElement`, `FloatingPanel.Title` is `HTMLHeadingElement`, and
    `FileUpload.ItemPreview` is `HTMLDivElement`.
  - Solid: `ColorPicker.ChannelSliderValueText` takes `span` props.
  - Svelte: `TreeView.Tree` takes `div` props and `AngleSlider.ValueText` takes `span` props.
  - Vue: `Drawer.Trigger`, `Drawer.CloseTrigger` and `PasswordInput.VisibilityTrigger` accept button attributes,
    `PasswordInput.Input` accepts input attributes, and `PasswordInput.Label`, `SignaturePad.Label` and
    `ColorPicker.ChannelSliderLabel` accept label attributes.
- Fix controlled props that accepted `bind:` but never wrote the new value back to the caller's variable. The following
  props are now bindable:
  - **Select**: `open`, `highlightedValue`
  - **Combobox**: `highlightedValue`
  - **Menu**: `highlightedValue`, `triggerValue`
  - **Dialog**, **Popover**, **Tooltip**, **HoverCard**: `triggerValue`
  - **Drawer**: `triggerValue`, `snapPoint`
  - **Editable**: `edit`
  - **ColorPicker**: `format`
  - **DateInput**: `placeholderValue`
  - **Marquee**: `paused`
  - **Toc**: `activeIds`
- Fix `DatePicker.TableCell` rendering without its `role`, ARIA and data attributes in every view.
- Fix `DatePicker.Table` throwing when it is rendered outside `DatePicker.View`. It now defaults to the day view, like
  the other frameworks.
- **Frame**: Content now renders inside the iframe document. It was mounted into the body that `srcdoc` replaced, so
  nothing showed.

- **FocusTrap**: An `autofocus` field inside the trap now gets focus when the trap starts, matching React, Solid and
  Vue.
- **General**: Fix types failing to resolve under `moduleResolution: node16` and `nodenext` without `skipLibCheck`.
- **Portal**: Fix content rendering into `document.body` instead of the shadow root set by `EnvironmentProvider`.
- **Avatar, Marquee, QrCode, Timer, Tooltip**: Fixed the `id` prop being ignored on the root.
- **Toc**: Fix `Toc.Indicator` rendering a `div` inside the `ul` of `Toc.List`; it now renders an `li` hidden from
  screen readers.
- **Toc**: Add `getNavProps()` to `useToc` and render `Toc.Nav` with it. `Toc.Nav` rendered the root props, so it
  carried `data-toc-root` and no `id`. It now carries `data-toc-nav` and its own `id`, so update any styles that target
  the nav through `[data-toc-root]`.

- **Toc**: Move `aria-labelledby` from `Root` to `Nav`, and render the root props on `RootProvider` in React and on
  `Root` in Svelte so the indicator keeps its position.

- **Toc (Svelte)**: `Toc.Nav` now reads the Toc from `Toc.Root` like the other frameworks and no longer accepts `useToc`
  props or creates its own Toc. Wrap it in `Toc.Root` if you were rendering it on its own.
- **Virtualizer**: `useListVirtualizer` and `useGridVirtualizer` now re-measure when the scroll container resizes
  (`observeScrollElementSize` defaults to `true`), matching `@ark-ui/web`. Lists mounted inside a hidden tab, dialog or
  collapsed panel no longer render empty. Pass `observeScrollElementSize: false` to opt out.

## [6.0.0-next.0] - 2026-10-05

### Changed

- **Svelte breaking**: `Dialog`'s `Positioner`, `Root`, `RootProvider`, `Title` and `Trigger` exports are now prefixed
  (`DialogPositioner` and so on). `StepsStepChangeDetails` is now `StepChangeDetails`, `ColorPickerColor` is `Color`,
  and `TabsContentState` / `TabsTriggerState` are `TabContentState` / `TabTriggerState`. Internals the other frameworks
  keep private are no longer exported, including `CheckboxProvider`, `splitCollapsibleProps` and
  `useTreeViewNodePropsContext`. Fix `render` receiving empty state in eleven Svelte parts, among them `Accordion.Item`,
  `Toast.Root` and `Select.Root`. Add `TimerTickDetails` to every framework, and `JsonTreeViewRootBaseProps` /
  `JsonTreeViewTreeBaseProps` to react, solid and vue.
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
- Bring the Svelte package up to the v6 API. Svelte had not had the pass Solid and Vue were given, so it carried the v1
  zag surface throughout. The library, its examples and its tests now match the other three frameworks. `TreeView` is
  restructured onto the node parts: `TreeView.Branch`, `TreeView.BranchContent` and their siblings are replaced by
  `TreeView.Node`, `TreeView.NodeGroup` and `TreeView.NodeGroupContent`, matching zag v2 and the other frameworks.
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
- Add the missing `Listbox.List` part, matching the React, Solid, and Vue packages.
- Forward each part's state into the `render` snippet. `render` received the props to bind but no state, so the second
  parameter was always the frozen empty object. 124 parts now pass the state their machine exposes, and each declares
  the type to go with it:
  ```svelte
  <Collapsible.Trigger>
    {#snippet render(props, state)}
      <button {...props()}>{state.open ? 'Open' : 'Closed'}</button>
    {/snippet}
  </Collapsible.Trigger>
  ```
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
- Migrate the `Presence` and Svelte `Menu` parts off the legacy `data-scope`/`data-part` attributes. `Presence` now
  renders the unified `data-presence-root` attribute, and the Svelte `Menu.Separator`/`Menu.Trigger` parts drop the
  redundant hardcoded attributes in favour of the ones Zag emits (`data-menu-separator`, `data-menu-trigger`).
- Fix `./hotkeys` and `./interaction` entrypoints missing from the published `exports` map. The build files shipped, but
  the publish config (`clean-package`) maintains its own `exports` map and was never updated when the `hotkeys` and
  `interaction` primitives were added, so `import { useHotkeys } from '@ark-ui/react/hotkeys'` failed with
  `ERR_MODULE_NOT_FOUND`. Both entrypoints are now included in the published map for every framework.
- **AngleSlider**: Fix `AngleSlider.ValueText` rendering empty when used without children. It now displays the current
  value in degrees.
- Accept a `render` snippet on every `Context` component. 55 of the 63 take `render`; `Avatar`, `Progress`, `QrCode` and
  `Timer` took `api`, and `Dialog`, `Drawer`, `Marquee` and `RadioGroup` took `children`. Those eight now take `render`
  too, and keep `api` / `children` as deprecated aliases, so existing code keeps working.
- Fix `Dialog.Description` and `Popover.Description` rendering a `p` element. React, Solid and Vue render a `div`, so a
  stylesheet or a nested block element written against one stack broke on the other.
- Render `FileUpload.ItemGroup` as `ul`, `Menu.Separator` as `hr`, `Slider.ValueText` as `span`, and
  `DatePicker.TableCellTrigger` and `Steps.List` as `div`, matching the element the other frameworks render.
- Export the `Fieldset` namespace's prop types under their namespaced names. Every other Svelte namespace aliases them —
  `Field.RootProps`, `Dialog.RootProps`, `Accordion.ItemProps` and so on — but `fieldset.ts` re-exported the flat
  `FieldsetRootProps` / `FieldsetLegendProps` names, so `Fieldset.RootProps` and its siblings did not resolve and the
  `BaseProps` variants were not exported at all. This matches the React package, whose `Fieldset` namespace already
  aliases both.
- **JsonTreeView**: Fix `bind:expandedValue`, `bind:selectedValue`, `bind:checkedValue` and `bind:focusedValue` not
  syncing, and the tree not re-rendering when `data` changes. `useJsonTreeView` now also reacts to `data` changes.
- Fix the `asChild` props function rejecting an SVG child. It returned `HTMLAttributes<HTMLElement>`, whose event
  handlers don't accept an `SVGElement`, so `<svg {...props()}>` failed to typecheck without a cast. It now returns
  attributes any element accepts, which keeps spreading a part's props onto a different element (a trigger rendered as
  `<a>`) working.
  - Export `HTMLProps`, `HTMLTag`, `PolymorphicProps`, `PropsFn` and `RefAttribute`, so wrappers can type their own
    polymorphic props the way `@ark-ui/react` exports `HTMLArkProps` and `PolymorphicProps`.
- Fix `Portal` leaving its content in the DOM when unmounted immediately after mounting.
  - Fix `Portal` not moving its content when the `container` prop changes.
- Fix composing one part inside another part's `render` snippet. The props function was typed as returning Svelte's
  `HTMLAttributes`, whose `id` is `string | null`. Ark parts take `string | undefined`, so spreading the props into a
  part did not typecheck:
  ```svelte
  <Tooltip.Trigger>
    {#snippet render(props)}
      <Checkbox.Root {...props({ class: styles.Root })}>
  ```
  The factory merges the machine's props, where `id` is always a string, so the nullable type was never accurate.
- Fix `bind:ref` staying `null` when a part renders through the `render` or `asChild` snippet. The ref now resolves to
  the element the snippet spreads `props()` onto, the same as the default element. The `svelte` peer dependency is now
  `>=5.29.0`, the first version with attachments. Several parts already relied on them, so this corrects the range
  rather than raising the real minimum.
- Fix `Select.ValueText` rendering its `placeholder` as a DOM attribute. The component spread every prop onto the
  underlying `span`, so the fallback text showed up as `placeholder="…"` in the markup. `Listbox.ValueText` and
  `DatePicker.ValueText` already split it out.
- Fix `Tabs.Content` omitting the presence props. The content merged only the machine props, so it never carried
  `data-state="open" | "closed"` (the React, Solid and Vue implementations do) and it was hidden the moment the tab
  changed, cutting exit animations short.
- Fix `Tooltip.Root` ignoring a controlled `open` prop. The root destructured `open` out of its props and never passed
  it to the machine, so `<Tooltip.Root open={true}>` (or a `bind:open` the parent drives) rendered a closed tooltip. The
  other popper roots (`Dialog`, `Popover`, `HoverCard`) already forward it.
- Fix `Toaster` dropping the group props it accepts. `dir` and `getRootNode` were typed on the component but never
  reached the group machine — the locale and environment contexts always won, and both props were spread onto the region
  element instead. The toast region's `aria-label` is now settable through a `label` prop, which is forwarded to
  `getGroupProps`.
- Fix issue where the tour backdrop stayed visible after the tour was closed
- Fix `Tour.Spotlight` disappearing immediately when the tour closes, so its exit animation can run.
- Export the missing Tour types, including `TourStepsChangeDetails` for `onStepsChange`, and add flat `Tour*` aliases
  for the step, action, and callback detail types.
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

## [5.24.1] - 2026-08-28

### Fixed

- **NavigationMenu**: Fix `NavigationMenu.Content` throwing `document is not defined` during SSR.

## [5.24.0] - 2026-08-21

### Added

- **Toc**: Add a table of contents component that tracks which headings are in view as the reader scrolls (preview).

  ```svelte
  <Toc.Root {items}>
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

- **Presence**: Add `onEnterComplete`, called when the enter animation finishes.

### Fixed

- **General**: Export `ariaAttr` and `dataAttr` from the package root.

## [5.23.1] - 2026-08-17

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

## [5.23.0] - 2026-08-01

### Added

- **NumberInput**: Add `largeStep` (<kbd>Shift</kbd>, default `10 * step`) and `smallStep` (<kbd>Alt</kbd>, default
  `step / 10`) props.

  ```svelte
  <NumberInput.Root largeStep={20} smallStep={0.5} />
  ```

- **Slider**: Add a `largeStep` prop for <kbd>Shift</kbd> and <kbd>PageUp</kbd>/<kbd>PageDown</kbd> (default
  `10 * step`).

- **Dialog / Drawer**: Add `data-autofocus` and `data-no-autofocus` to control which element receives focus on open.

  ```svelte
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
    const blob = await imageCropper().getCroppedImage({ maxSize: { width: 512, height: 512 } })
    ```

### Fixed

- **General**
  - Fix machine exit actions running when a component is disposed before the machine starts.
  - Fix `defaultValue` being resolved before `value`.

- **Field**
  - Fix PasswordInput, PinInput and FileUpload ignoring `invalid`, `disabled`, `readOnly`, `required` and `ids` from
    `Field.Root`.
  - Fix `Field.Textarea` with `autoresize` dispatching a synthetic `input` event when `value` is set programmatically,
    which broke controlled state.

- **Toast**
  - Expose the toast data generic on `createToaster` so `CreateToasterReturn<T>` can type custom data.
  - Fix a height flicker when expanding the stack in overlap mode.

- **ScrollArea**: Fix `ScrollArea.RootProvider` not applying the root props.

- **PasswordInput**: Fix `PasswordInput.RootProvider` spreading `value` onto the root element and rendering children
  twice.

- **JsonTreeView**: Fix `JsonTreeView.RootProvider` forwarding `options` to the tree view and rendering children twice.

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

- **Drawer**: Fix the backdrop flickering on a controlled close when the `open` setter is async.

- **Overlays**
  - Fix closing an overlay stealing focus back from an element the app focused in the meantime.
  - Fix closing a nested overlay throwing when the outer container has no connected focusable element.
  - Fix the focus ring not showing on the returned-to element after closing with <kbd>Escape</kbd>.
  - Fix scroll lock targeting `<body>` when `<html>` is the scroll container.

- **ImageCropper**: Fix `getCroppedImage()` and `getCropData()` returning the wrong region after rotating or flipping.

- **Marquee**: Fix scroll speed depending on content width.

- **Popover**: Fix tabbing out of portalled content looping back in when the trigger is the last tabbable element.

- **SignaturePad**: Fix controlled `paths` drifting out of sync. The in-progress stroke now stays in
  `onDraw.currentPath` until the stroke ends instead of being appended to `paths`.

- **Splitter**
  - Fix collapsed panels sizing to `minSize` instead of `collapsedSize`.
  - Fix keyboard resizing breaking when a resize trigger got focus while hovered.

- **Tour**
  - Fix dismissing a tour from a step's `effect` skipping cleanup and the `completed` status.
  - Fix a tooltip step's position resetting when the tour closes.
  - Fix a step action with `action: "skip"` doing nothing.

## [5.22.1] - 2026-06-06

### Fixed

- **Dialog / Drawer**: Fix presence props such as `onExitComplete` missing from the `RootProvider` type declarations.

- **DateInput**: Fix segment placeholders for locales with explicit script subtags.

- **Drawer**: Fix flickering when a controlled drawer is swiped or backdrop-closed while the `open` setter is async.

- **ImageCropper**: Fix `getCroppedImage` and `getCropData` returning the wrong region when the image is displayed at a
  size different from its natural resolution.

- **PinInput**: Fix `data-filled` being set on every input on first render.

- **SignaturePad**: Fix the `dir` prop not being forwarded to the DOM.

## [5.22.0] - 2026-05-26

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

## [5.21.2] - 2026-04-22

### Fixed

- **Field**: Export `FieldItem` component from the top-level package. The component was previously only accessible via
  the `Field.Item` namespace.

- **DownloadTrigger**: Extract the download logic into a `useDownload` hook. The `DownloadTrigger` component now simply
  consumes this hook, making the browser-download behavior reusable outside of the trigger component.

## [5.21.1] - 2026-04-14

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

## [5.21.0] - 2026-04-10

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

- **Dialog, Drawer, NavigationMenu, Tabs, Tour**: Fix `lazyMount` and `unmountOnExit` not working for backdrop.

- **NumberInput, Progress**: Fix `locale` from `LocaleProvider` not being passed to the underlying machine.

- **Select, TagsInput, RadioGroup, RatingGroup, Pagination**: Fix unwanted props being forwarded to the DOM elements.

- **Date Input**: Fix crash where `event.nativeEvent.isComposing` is `undefined`. The composing check now uses a
  framework-agnostic utility that works across all adapters.

- **Dialog / Drawer**: Avoid setting inline `pointer-events` when modal, letting the dismissable layer manage it
  instead.

- **File Upload**: Automatically reject duplicate files with `FILE_EXISTS` error. Previously, uploading the same file
  twice was silently accepted and deleting one duplicate removed all of them.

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

- **Menu**: Fix issue where quick diagonal pointer movement toward an open submenu could flash the highlight across
  sibling items you skim past.

## [5.20.0] - 2026-03-26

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

## [5.19.1] - 2026-03-03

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

## [5.19.0] - 2026-02-27

### Added

- **Format**: Added `Format.Time` for formatting time values and examples for basic, date input, seconds, custom AM/PM
  labels, and locale

### Fixed

- **Build**: Fixed CJS build issues in downstream Zag.js packages

- **Download Trigger**: Fixed window resolution to use environment context in custom environments (for example, iframes)

## [5.18.0] - 2026-02-26

### Added

- **Date Picker**: Added non-Gregorian calendar support via `createCalendar` prop (Persian, Buddhist, Islamic, Hebrew,
  and other calendar systems)

  ```svelte
  <script>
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

  <DatePicker.Root locale="fa-IR" {createCalendar}>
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

- **Svelte**: Fixed `state_unsafe_mutation` warning during component teardown

## [5.16.0] - 2026-02-04

### Added

- **Date Picker**: Added `ValueText` component for displaying selected date value(s) with placeholder support and
  snippet for custom formatting

- **Scroll Area**: Added overflow CSS variables (`--scroll-area-overflow-{x,y}-{start,end}`) for scroll fade effects

- **Slider**: Added `thumbCollisionBehavior` prop (`none`, `push`, `swap`)

- **Steps**: Added `isStepValid`, `isStepSkippable`, and `onStepInvalid` for validation support

- **Tags Input**: Added `placeholder` prop (shown only when no tags exist)

- **Tooltip**: Added `data-instant` attribute for instant animations

### Fixed

- **Auto Resize**: Fixed change event not emitted after clearing controlled textarea

- **Date Picker**: Fixed `visibleRangeText` to show correct format based on current view (year/month/day)

- **Dismissable**: Fixed issue where closing a nested dialog/popover would incorrectly close its parent layers

- **Menu**: Fixed glitchy submenu behavior when hovering between trigger items quickly

- **Checkbox**: Fixed individual checkbox props being overridden by `CheckboxGroup`

- **Factory**: Fixed textarea hydration marker issue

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

## [5.15.0] - 2025-12-10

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
  - Fixed issue where input element doesn't sync when `formatOptions` changes dynamically
  - Ensured cursor position is preserved when `Enter` key is pressed and formatting is triggered
  - Fixed cursor jumping to start when value is changed externally via props while user is typing

- **Pagination**: Fixed ellipsis showing when only 1 page gap

- **Rating Group**: Fixed issue where rating group becomes unfocusable via keyboard when value is 0

- **Tooltip**: Fixed tooltip not showing when scrolling with pointer over trigger

- **Collapsible, Presence, Tour**: Fixed machines setting reactive state in unmount lifecycle

### Changed

- **Tree View**: `getVisibleNodes()` now returns `{ node, indexPath }[]` instead of `node[]`

## [5.14.1] - 2025-11-22

### Fixed

- **Floating Panel**:
  - Fixed resize trigger issue with `n` axis by explicitly setting `top: 0`
  - Fixed `draggable` and `resizable` options not being respected when set to `false`

- **Presence**: Fixed regression where UNMOUNT transition might not be called consistently

## [5.14.0] - 2025-11-20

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

## [5.13.0] - 2025-11-14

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

- **Slider**:
  - Fixed `Slider.ValueText` not displaying default value when no children provided
  - Fixed `SliderThumbPropsProvider` to use modern Svelte 5 runes (`$props()` and `{@render children?.()}`)

- **Combobox**:
  - Fixed focus stealing in controlled open mode
  - Removed problematic `aria-hidden` behavior to allow interaction with other page elements

## [5.12.1] - 2025-11-02

### Fixed

- **Dialog, Popover**: Improved shadow DOM support for interact outside and focus trap detection

- **Marquee**: Fixed Firefox flicker and added GPU acceleration

- **Dialog**: Fixed layout shift issue when using `scrollbar-gutter: stable` in CSS

- **Slider**: Fixed `onValueChangeEnd` callback not triggering for programmatic value changes

## [5.12.0] - 2025-11-01

### Added

- **Marquee** [New]: Initial release of marquee component for continuously scrolling content

### Fixed

- **Angle Slider**: Resolved an issue where dragging the thumb from non-center positions caused unexpected value jumps.
  The thumb now maintains consistent positioning relative to the initial click point.

- **Slider**: Fixed a problem where the thumb offset shifted dynamically during dragging, resulting in value jumps. The
  offset now remains constant from the pointer throughout the drag operation.

- **Svelte**: Refactored `mergeProps` to return class values as arrays, delegating resolution to Svelte's native class
  handling for improved support of conditional classes and objects.

- **Date Picker**: Resolved a crash in the range date picker occurring when users typed the end date first by
  implementing `null`/`undefined` checks for date property access.

- **Radio Group**: Reverted to `offsetLeft`/`offsetTop` calculations to restore correct indicator positioning within
  scrollable container contexts.

- **Tabs**: Reverted to `offsetLeft`/`offsetTop` calculations to fix indicator positioning issues in scrollable
  containers.

- **Tour**:
  - Corrected improper effect cleanup procedures
  - Fixed wait step functionality
  - Added step validation on mount to verify configuration validity

## [5.11.2] - 2025-10-18

### Fixed

- **Angle Slider**: Fix accessibility violation where the slider thumb element lacked an accessible name. The thumb now
  supports `aria-label` and `aria-labelledby` props, and automatically falls back to the label element's ID for proper
  ARIA labeling.

- **Select**: Fix accessibility violation where the required state was not set correctly to on the trigger.

- **Tags Input**: Fix issue where entering a custom tag with combobox integration required pressing `Enter` twice. The
  tags-input now correctly handles custom values when the combobox has no highlighted item (`aria-activedescendant` is
  empty), allowing the tag to be added on the first `Enter` press.

## [5.11.1] - 2025-10-15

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

## [5.11.0] - 2025-10-08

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
    - Add `onRenameStart`, `onBeforeRename`, and `onRenameComplete` callbacks for rename lifecycle
    - Add `CheckedChangeDetails`, `LoadChildrenErrorDetails`, `RenameStartDetails`, and `RenameCompleteDetails` type
      exports

### Fixed

- **Select**: Fix issue where `Select.HiddenSelect` doesn't emit correct values when using custom objects with
  `itemToValue`

- **Field**: Fix issue where `bind:value` doesn't work correctly in `Field.Textarea`, `Field.Input`, and `Field.Select`
  components

- **Password Input**: Fix issue where `bind:value` doesn't work correctly in `PasswordInput.Input` component

- **Scroll Area**: Fix RTL horizontal scrollbar positioning on Safari

- **Slider**: Fix issue where slider continues dragging when disabled during drag operation.

- **Switch**: Fix issue where `data-active` is inconsistently applied when `disabled` state changes at runtime

- **Presence**: Fix issue where exit animations don't work on subsequent toggles when using `lazyMount` and
  `unmountOnExit` together

## [5.10.1] - 2025-09-27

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

- **Select**: Fix inconsistent `lazyMount`/`unmountOnExit` behavior where the positioner remained in the DOM when the
  component was closed, while the content was correctly unmounted.

- **Exports**: Fix issue where Node.js programs like PandaCSS were not able to resolve the `@ark-ui/svelte/anatomy`
  entrypoint due to the missing `default` condition

## [5.10.0] - 2025-09-17

### Added

- Added `mergeProps` utility for combining multiple props objects with proper event handler and className merging.

- Added `createContext` utility for creating typed React contexts with improved DX.

```tsx
import { createContext } from '@ark-ui/solid/utils'
```

## [5.9.1] - 2025-09-14

### Fixed

- **General**: Fix issue where `mergeProps` throws when `props` is `undefined` or `null`

## [5.9.0] - 2025-09-14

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

- **Svelte**: Fix Svelte warning about state reference capturing initial value instead of current reactive state

- **Menu**
  - Fix issue where hovering a partially visible item with pointer causes it to scroll into view
  - Fix issue where keyboard activation of menu items with `target="_blank"` would open two tabs

- **Tabs**: Fix issue where `ids` for `item` and `content` could not be customized

- **Toast**: Allow creating a toast store without any arguments

## [5.8.0] - 2025-09-08

### Added

- **Field**: Add `data-required` attribute to `Field.Label`

- **Select, Combobox, Listbox, TreeView**: Export `RootComponent` and `RootProviderComponent` types which are useful
  when building compositions that wrap the `Root` and `RootProvider` components and you still want type-safety for the
  collection.

### Fixed

- **Menu**: Fix `Menu.ItemText` not working inside `Menu.TriggerItem`

## [5.7.0] - 2025-08-28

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

## [5.6.0] - 2025-08-24

### Added

- **Functions**: Add `useAsyncList` and `useCollator` functions for managing asynchronous list operations and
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

## [5.5.0] - 2025-08-20

### Added

- **Highlight Word**: Add `exactMatch` option that enables whole-word matching using regex word boundaries.

### Fixed

- **Menu**: Fix context menu repositioning logic

- **Scroll Area**: Add `data-hover` to scroll area

## [5.4.0] - 2025-08-18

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

## [5.3.4] - 2025-08-14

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

### Changed

- **Async List**: Improve type inference for descriptors

- **Framework Components**: Improve runtime performance of components

## [5.3.3] - 2025-08-01

### Fixed

- **Carousel**: Fix issue where controlled carousel ignores last slide

## [5.3.2] - 2025-07-26

### Fixed

- **Dialog**
  - Sync content `--layer-index` with positioner and backdrop
  - Decouple `trapFocus` from `modal` so it's possible to set `modal=false` and `trapFocus=true`

## [5.3.1] - 2025-07-23

### Fixed

- **Date Picker**: Fixed issue where hovered range was connect to selected values, when it shouldn't

- **Tree View**: Fixed issue where tree view doesn't scroll into view when content overflows.

- **Portal**: Fix issue in SvelteKit where `Portal` component doesn't work as expected.

## [5.3.0] - 2025-07-22

### Added

- **Collection**: Add `useListSelection` function for managing collection item selection with support for
  single/multiple selection modes

  ```js
  const collection = createListCollection({ items: ['React', 'Vue', 'Angular'] })
  const selection = useListSelection({ collection })

  // Check if item is selected
  const isSelected = selection.isSelected('Svelte')

  // Select/deselect items
  selection.select('Svelte')
  selection.toggle('Angular')
  ```

- **File Upload**: Add support for `bind:acceptedFiles` and `defaultAcceptedFiles` to programmatically control the
  accepted files

- **Signature Pad**: Add support for `bind:paths` and `defaultPaths` to programmatically control the paths

- **Date Picker**: Added hover range preview support for date picker range selection. Added `inHoveredRange`,
  `firstInHoveredRange`, and `lastInHoveredRange` properties to `DayTableCellState` with corresponding data attributes
  `data-in-hover-range`, `data-hover-range-start`, and `data-hover-range-end`.

  Hover range states are only active when not overlapping with actual selected range, enabling distinct styling for
  hover preview vs actual selection in range mode.

### Fixed

- **Date Picker**: Fix date comparison issues when time components are involved. This resolves critical issues with date
  comparison operations when different date types (`CalendarDate`, `CalendarDateTime`, `ZonedDateTime`) are mixed,
  particularly in scenarios involving time components.

## [5.2.0] - 2025-07-18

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

- **Portal**: Fix issue where `lifecycle_double_unmount` warning could be triggered.

## [5.1.1] - 2025-07-05

### Fixed

- **Combobox**
  - Expose `reason` to `onOpenChange` and `onInputValueChange` callbacks
  - Expose `api.clearHighlightedValue` function to clear highlighted value

- **Date Picker**
  - Fix issue where datepicker errors when setting `selectionMode=range` and `minView=year`
  - Fix issue where `focusedValue` could not be fully controlled

- **Listbox**: Select highlighted item only if it exists in the collection

- **Progress**: Improve `valueAsString` formatting

- **Select**
  - Select highlighted item only if it exists in the collection
  - Expose `api.clearHighlightedValue` function to clear highlighted value

- **Tour**: Fix an issue where the `goto` function in `StepActionMap` doesn't work when passing step IDs (string)

- **Tree View**: Expose `id` in the tree node state

## [5.1.0] - 2025-07-01

### Added

- **Angle Slider [New]**: Add support for angle slider component for angle selection.

- **Color Picker**: Add support for `inline` prop to render color picker inline

- **Date Picker**: Add support for `inline` prop to render the date calendar inline

### Fixed

- **Color Picker**: Auto-prefix Hex values with `#` if missing when using the `hex` channel input

- **Menu**: Fix interaction outside detection for focusable context trigger

- **Tree View**: Improve support for rendering tree items as links

## [5.0.5] - 2025-06-28

### Fixed

- Fix issue where `bind:ref` doesn't work with components, making it impossible to access the underlying DOM element.
  Now, you can pass `bind:ref` to all components.

  ```svelte
  <script lang="ts">
    let rootNode = $state<HTMLDivElement | null>(null)

    $inspect(rootNode)
  </script>

  <Accordion.Root bind:ref={rootNode}>
    <Accordion.Item value="item-1">
      <Accordion.Trigger>Item 1</Accordion.Trigger>
      <Accordion.Content>Content 1</Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
  ```

- Improve prop reactivity across all components.

## [5.0.4] - 2025-06-27

### Fixed

- **Combobox, Select, Listbox**: Fix issue where rehydrating `defaultValue` or `value` after fetching items doesn't
  update the `valueAsString`

## [5.0.3] - 2025-06-27

### Fixed

- **Tree View**: Fix tree traversal for querying last node

## [5.0.2] - 2025-06-26

### Fixed

- **Date Picker**: Fix issue with keyboard selection where setting unavailable date causes month view to behave
  differently from clicking with mouse

- **Toast**: Fix issue where app crashes when `toaster.promise` is called without loading option. The `loading` option
  is now required. A warning will be logged if it is not provided

- **Tree View**
  - Fix issue where clicking a branch with indeterminate state doesn't check its child nodes
  - Remove `aria-busy` attribute from branch trigger when not loading children
  - Expose node details in `onExpandChange`, `onSelectionChange` and `onFocusChange`

- **Angle Slider**: Fix issue where scrubbing doesn't feel smooth on touch devices

- **Timer**
  - Fix issue where timer could continue beyond `targetMs` when window is not visible
  - Add validation to ensure `startMs` and `targetMs` are configured correctly
  - Fix `progressPercent` calculation for countdown timers

## [5.0.1] - 2025-06-23

### Fixed

- **Accordion**: Fix issue where `Accordion.ItemContext` doesn't work

- **Listbox**: Fix issue where `Listbox.ItemContext` was not exported

## [5.0.0] - 2025-06-23

### Added

- **Tree View**
  - Add support for checkbox state for checkbox trees via `defaultCheckedValue`, `checkedValue`, `onCheckedChange` props
  - Add callback for when `loadChildren` fails via `onLoadChildrenError` prop

### Fixed

- **Progress**
  - Fix issue where setting orientation to `vertical` don't work
  - Fix issue where setting `defaultValue` to `null` doesn't show indeterminate state

## [5.0.0-0] - 2025-06-19

### Added

- Added all components to match React and Vue packages.

## [0.3.0] - 2025-01-08

- Added `Format` component.

- Added `Progress` component.

## [0.2.0] - 2024-12-12

## Added

- Added `Ark` factory component for `asChild` prop.

- Added `Environment` component.

- Added `Collection` helpers.

- Added `Timer` component.

- Added `Highlight` component.

- Added `QrCode` component.

## [0.1.0] - 2024-11-27

### Added

- Added `Avatar` component.

## [0.0.0] - 2024-11-27
