export type {
  DismissDetails as DialogDismissDetails,
  Dismissable as DialogDismissable,
  OpenChangeDetails as DialogOpenChangeDetails,
  OpenChangeReason as DialogOpenChangeReason,
  TriggerValueChangeDetails as DialogTriggerValueChangeDetails,
} from '@zag-js/dialog'
export { isDismissedFromInside } from '@zag-js/dialog'
export {
  default as DialogBackdrop,
  type DialogBackdropBaseProps,
  type DialogBackdropProps,
  type DialogBackdropState,
} from './dialog-backdrop.vue'
export {
  default as DialogCloseTrigger,
  type DialogCloseTriggerBaseProps,
  type DialogCloseTriggerProps,
} from './dialog-close-trigger.vue'
export {
  default as DialogContent,
  type DialogContentBaseProps,
  type DialogContentProps,
  type DialogContentState,
} from './dialog-content.vue'
export { default as DialogContext, type DialogContextProps } from './dialog-context.vue'
export {
  default as DialogDescription,
  type DialogDescriptionBaseProps,
  type DialogDescriptionProps,
} from './dialog-description.vue'
export {
  default as DialogPositioner,
  type DialogPositionerBaseProps,
  type DialogPositionerProps,
  type DialogPositionerState,
} from './dialog-positioner.vue'
export {
  default as DialogRootProvider,
  type DialogRootProviderBaseProps,
  type DialogRootProviderEmits,
  type DialogRootProviderProps,
} from './dialog-root-provider.vue'
export {
  default as DialogRoot,
  type DialogRootBaseProps,
  type DialogRootEmits,
  type DialogRootProps,
} from './dialog-root.vue'
export { default as DialogTitle, type DialogTitleBaseProps, type DialogTitleProps } from './dialog-title.vue'
export {
  default as DialogTrigger,
  type DialogTriggerBaseProps,
  type DialogTriggerProps,
  type DialogTriggerState,
} from './dialog-trigger.vue'
export { dialogAnatomy } from './dialog.anatomy.ts'
export { useDialog, type UseDialogProps, type UseDialogReturn } from './use-dialog.ts'
export { useDialogContext, type UseDialogContext } from './use-dialog-context.ts'

export * as Dialog from './dialog.ts'
