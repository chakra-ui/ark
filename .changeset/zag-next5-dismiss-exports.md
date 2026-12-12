---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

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

- **Dialog**: Export the `DialogDismissable` and `DialogOpenChangeReason` types, and `DialogDismissDetails` in
  `@ark-ui/web`.
- **Drawer**: Export the `DrawerDismissable` and `DrawerOpenChangeReason` types, and `DrawerDismissDetails` in
  `@ark-ui/web`.
- **Popover**: Export the `PopoverDismissable` and `PopoverOpenChangeReason` types, and `PopoverDismissDetails` in
  `@ark-ui/web`.
- **HoverCard**: Export the `HoverCardDismissable` and `HoverCardOpenChangeReason` types, and `HoverCardDismissDetails`
  in `@ark-ui/web`.
- **Menu**: Export the `MenuDismissable` and `MenuOpenChangeReason` types, and `MenuDismissDetails` in `@ark-ui/web`.
- **Select**: Export the `SelectDismissable` and `SelectOpenChangeReason` types, and `SelectDismissDetails` in
  `@ark-ui/web`.
- **Combobox**: Export the `ComboboxDismissable` and `ComboboxOpenChangeReason` types, and `ComboboxDismissDetails` in
  `@ark-ui/web`.
- **ColorPicker**: Export the `ColorPickerDismissable` and `ColorPickerOpenChangeReason` types, and
  `ColorPickerDismissDetails` in `@ark-ui/web`.
- **Tour**: Export the `TourDismissable` type, and `TourDismissDetails` in `@ark-ui/web`.
- **DatePicker**: Export the `DatePickerOpenChangeReason` type.
- **Tooltip**: Export the `TooltipOpenChangeReason` type.
- **FloatingPanel**: Export the `FloatingPanelOpenChangeReason` type.
