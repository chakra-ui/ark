export type { Edge, LoadMoreDetails, LoadMoreReason, Orientation, Status } from '@zag-js/infinite-scroll'
export {
  InfiniteScrollContext as Context,
  type InfiniteScrollContextProps as ContextProps,
} from './infinite-scroll-context.tsx'
export {
  InfiniteScrollIndicator as Indicator,
  type InfiniteScrollIndicatorBaseProps as IndicatorBaseProps,
  type InfiniteScrollIndicatorProps as IndicatorProps,
} from './infinite-scroll-indicator.tsx'
export {
  InfiniteScrollRoot as Root,
  type InfiniteScrollRootBaseProps as RootBaseProps,
  type InfiniteScrollRootProps as RootProps,
} from './infinite-scroll-root.tsx'
export {
  InfiniteScrollRootProvider as RootProvider,
  type InfiniteScrollRootProviderBaseProps as RootProviderBaseProps,
  type InfiniteScrollRootProviderProps as RootProviderProps,
} from './infinite-scroll-root-provider.tsx'
export {
  InfiniteScrollSentinel as Sentinel,
  type InfiniteScrollSentinelBaseProps as SentinelBaseProps,
  type InfiniteScrollSentinelProps as SentinelProps,
} from './infinite-scroll-sentinel.tsx'
