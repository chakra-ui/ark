export type { PressedChangeDetails } from '@zag-js/toggle'
export { default as Context, type ToggleContextProps as ContextProps } from './toggle-context.svelte'
export { default as Indicator, type ToggleIndicatorProps as IndicatorProps } from './toggle-indicator.svelte'
export {
  default as Root,
  type ToggleRootBaseProps as RootBaseProps,
  type ToggleRootProps as RootProps,
  type ToggleRootState as RootState,
} from './toggle-root.svelte'
export { toggleAnatomy } from './toggle.anatomy.ts'
