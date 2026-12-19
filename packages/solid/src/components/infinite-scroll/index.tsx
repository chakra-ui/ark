export type {
  Edge as InfiniteScrollEdge,
  LoadMoreDetails as InfiniteScrollLoadMoreDetails,
  LoadMoreReason as InfiniteScrollLoadMoreReason,
  Status as InfiniteScrollStatus,
} from '@zag-js/infinite-scroll'
export { InfiniteScrollContext, type InfiniteScrollContextProps } from './infinite-scroll-context.tsx'
export {
  InfiniteScrollIndicator,
  type InfiniteScrollIndicatorBaseProps,
  type InfiniteScrollIndicatorProps,
} from './infinite-scroll-indicator.tsx'
export {
  InfiniteScrollRoot,
  type InfiniteScrollRootBaseProps,
  type InfiniteScrollRootProps,
} from './infinite-scroll-root.tsx'
export {
  InfiniteScrollRootProvider,
  type InfiniteScrollRootProviderBaseProps,
  type InfiniteScrollRootProviderProps,
} from './infinite-scroll-root-provider.tsx'
export {
  InfiniteScrollSentinel,
  type InfiniteScrollSentinelBaseProps,
  type InfiniteScrollSentinelProps,
} from './infinite-scroll-sentinel.tsx'
export { infiniteScrollAnatomy } from './infinite-scroll.anatomy.ts'
export { useInfiniteScroll, type UseInfiniteScrollProps, type UseInfiniteScrollReturn } from './use-infinite-scroll.ts'
export { useInfiniteScrollContext, type UseInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export * as InfiniteScroll from './infinite-scroll.ts'
