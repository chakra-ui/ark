export type { Edge, LoadMoreDetails, LoadMoreReason, Orientation, Status } from '@zag-js/infinite-scroll'
export { default as Context, type InfiniteScrollContextProps as ContextProps } from './infinite-scroll-context.vue'
export {
  default as Indicator,
  type InfiniteScrollIndicatorBaseProps as IndicatorBaseProps,
  type InfiniteScrollIndicatorProps as IndicatorProps,
} from './infinite-scroll-indicator.vue'
export {
  default as Root,
  type InfiniteScrollRootBaseProps as RootBaseProps,
  type InfiniteScrollRootProps as RootProps,
} from './infinite-scroll-root.vue'
export {
  default as RootProvider,
  type InfiniteScrollRootProviderBaseProps as RootProviderBaseProps,
  type InfiniteScrollRootProviderProps as RootProviderProps,
} from './infinite-scroll-root-provider.vue'
export {
  default as Sentinel,
  type InfiniteScrollSentinelBaseProps as SentinelBaseProps,
  type InfiniteScrollSentinelProps as SentinelProps,
} from './infinite-scroll-sentinel.vue'
