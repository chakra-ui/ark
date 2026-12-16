export type {
  ElementIds as FloatingPanelElementIds,
  HandlePlacement as FloatingPanelHandlePlacement,
  IntlTranslations as FloatingPanelIntlTranslations,
  OpenChangeDetails as FloatingPanelOpenChangeDetails,
  OpenChangeReason as FloatingPanelOpenChangeReason,
  OpenPositionDetails as FloatingPanelOpenPositionDetails,
  Point as FloatingPanelPoint,
  PositionChangeDetails as FloatingPanelPositionChangeDetails,
  Size as FloatingPanelSize,
  SizeChangeDetails as FloatingPanelSizeChangeDetails,
  Stage as FloatingPanelStage,
  StageChangeDetails as FloatingPanelStageChangeDetails,
} from '@zag-js/floating-panel'

export {
  default as FloatingPanelBody,
  type FloatingPanelBodyProps,
  type FloatingPanelBodyBaseProps,
} from './floating-panel-body.vue'

export {
  default as FloatingPanelCloseTrigger,
  type FloatingPanelCloseTriggerProps,
  type FloatingPanelCloseTriggerBaseProps,
} from './floating-panel-close-trigger.vue'

export {
  default as FloatingPanelContent,
  type FloatingPanelContentProps,
  type FloatingPanelContentBaseProps,
  type FloatingPanelContentState,
} from './floating-panel-content.vue'

export { default as FloatingPanelContext, type FloatingPanelContextProps } from './floating-panel-context.vue'

export {
  default as FloatingPanelDragTrigger,
  type FloatingPanelDragTriggerProps,
  type FloatingPanelDragTriggerBaseProps,
} from './floating-panel-drag-trigger.vue'

export {
  default as FloatingPanelHeader,
  type FloatingPanelHeaderProps,
  type FloatingPanelHeaderBaseProps,
} from './floating-panel-header.vue'

export {
  default as FloatingPanelPositioner,
  type FloatingPanelPositionerProps,
  type FloatingPanelPositionerBaseProps,
} from './floating-panel-positioner.vue'

export {
  default as FloatingPanelResizeTrigger,
  type FloatingPanelResizeTriggerProps,
  type FloatingPanelResizeTriggerBaseProps,
  type FloatingPanelResizeTriggerState,
} from './floating-panel-resize-trigger.vue'

export {
  default as FloatingPanelStageTrigger,
  type FloatingPanelStageTriggerProps,
  type FloatingPanelStageTriggerBaseProps,
  type FloatingPanelStageTriggerState,
} from './floating-panel-stage-trigger.vue'

export {
  default as FloatingPanelRoot,
  type FloatingPanelRootProps,
  type FloatingPanelRootEmits,
  type FloatingPanelRootBaseProps,
} from './floating-panel-root.vue'

export {
  default as FloatingPanelRootProvider,
  type FloatingPanelRootProviderProps,
  type FloatingPanelRootProviderEmits,
  type FloatingPanelRootProviderBaseProps,
} from './floating-panel-root-provider.vue'

export {
  default as FloatingPanelTitle,
  type FloatingPanelTitleProps,
  type FloatingPanelTitleBaseProps,
} from './floating-panel-title.vue'

export {
  default as FloatingPanelTrigger,
  type FloatingPanelTriggerProps,
  type FloatingPanelTriggerBaseProps,
  type FloatingPanelTriggerState,
} from './floating-panel-trigger.vue'

export {
  default as FloatingPanelControl,
  type FloatingPanelControlProps,
  type FloatingPanelControlBaseProps,
  type FloatingPanelControlState,
} from './floating-panel-control.vue'

export { useFloatingPanel, type UseFloatingPanelProps, type UseFloatingPanelReturn } from './use-floating-panel.ts'
export { useFloatingPanelContext, type UseFloatingPanelContext } from './use-floating-panel-context.ts'
export { floatingPanelAnatomy } from './floating-panel.anatomy.ts'

export * as FloatingPanel from './floating-panel.ts'
