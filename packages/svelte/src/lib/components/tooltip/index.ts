export type {
  OpenChangeDetails as TooltipOpenChangeDetails,
  OpenChangeReason as TooltipOpenChangeReason,
  TriggerValueChangeDetails as TooltipTriggerValueChangeDetails,
} from '@zag-js/tooltip'
export { default as TooltipArrow, type TooltipArrowBaseProps, type TooltipArrowProps } from './tooltip-arrow.svelte'
export {
  default as TooltipArrowTip,
  type TooltipArrowTipBaseProps,
  type TooltipArrowTipProps,
} from './tooltip-arrow-tip.svelte'
export {
  default as TooltipContent,
  type TooltipContentBaseProps,
  type TooltipContentProps,
  type TooltipContentState,
} from './tooltip-content.svelte'
export { default as TooltipContext, type TooltipContextProps } from './tooltip-context.svelte'
export {
  default as TooltipPositioner,
  type TooltipPositionerBaseProps,
  type TooltipPositionerProps,
} from './tooltip-positioner.svelte'
export { default as TooltipRoot, type TooltipRootBaseProps, type TooltipRootProps } from './tooltip-root.svelte'
export {
  default as TooltipRootProvider,
  type TooltipRootProviderBaseProps,
  type TooltipRootProviderProps,
} from './tooltip-root-provider.svelte'
export {
  default as TooltipTrigger,
  type TooltipTriggerBaseProps,
  type TooltipTriggerProps,
  type TooltipTriggerState,
} from './tooltip-trigger.svelte'
export {
  default as TooltipViewport,
  type TooltipViewportBaseProps,
  type TooltipViewportProps,
  type TooltipViewportState,
} from './tooltip-viewport.svelte'
export { tooltipAnatomy } from './tooltip.anatomy.ts'
export { useTooltipContext, type UseTooltipContext } from './use-tooltip-context.ts'
export { useTooltip, type UseTooltipProps, type UseTooltipReturn } from './use-tooltip.svelte.ts'

export * as Tooltip from './tooltip.ts'
