---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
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
