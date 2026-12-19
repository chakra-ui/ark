export type { Edge, LoadMoreDetails, LoadMoreReason, Orientation, Status } from '@zag-js/infinite-scroll'
export { default as Context, type InfiniteScrollContextProps as ContextProps } from './infinite-scroll-context.svelte'
export {
  default as Indicator,
  type InfiniteScrollIndicatorBaseProps as IndicatorBaseProps,
  type InfiniteScrollIndicatorProps as IndicatorProps,
} from './infinite-scroll-indicator.svelte'
export {
  default as Root,
  type InfiniteScrollRootBaseProps as RootBaseProps,
  type InfiniteScrollRootProps as RootProps,
} from './infinite-scroll-root.svelte'
export {
  default as RootProvider,
  type InfiniteScrollRootProviderBaseProps as RootProviderBaseProps,
  type InfiniteScrollRootProviderProps as RootProviderProps,
} from './infinite-scroll-root-provider.svelte'
export {
  default as Sentinel,
  type InfiniteScrollSentinelBaseProps as SentinelBaseProps,
  type InfiniteScrollSentinelProps as SentinelProps,
} from './infinite-scroll-sentinel.svelte'
