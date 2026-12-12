export type { PressedChangeDetails as TogglePressedChangeDetails } from '@zag-js/toggle'
export { default as ToggleContext, type ToggleContextProps } from './toggle-context.svelte'
export {
  default as ToggleIndicator,
  type ToggleIndicatorBaseProps,
  type ToggleIndicatorProps,
} from './toggle-indicator.svelte'
export {
  default as ToggleRoot,
  type ToggleRootBaseProps,
  type ToggleRootProps,
  type ToggleRootState,
} from './toggle-root.svelte'
export { toggleAnatomy } from './toggle.anatomy.ts'
export { useToggle, type UseToggleProps, type UseToggleReturn } from './use-toggle.svelte.ts'
export { useToggleContext, type UseToggleContext } from './use-toggle-context.ts'

export * as Toggle from './toggle.ts'
