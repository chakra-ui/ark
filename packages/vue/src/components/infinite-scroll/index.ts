export type {
  Edge as InfiniteScrollEdge,
  LoadMoreDetails as InfiniteScrollLoadMoreDetails,
  LoadMoreReason as InfiniteScrollLoadMoreReason,
  Status as InfiniteScrollStatus,
} from '@zag-js/infinite-scroll'
export { default as InfiniteScrollContext, type InfiniteScrollContextProps } from './infinite-scroll-context.vue'
export {
  default as InfiniteScrollIndicator,
  type InfiniteScrollIndicatorBaseProps,
  type InfiniteScrollIndicatorProps,
} from './infinite-scroll-indicator.vue'
export {
  default as InfiniteScrollRoot,
  type InfiniteScrollRootBaseProps,
  type InfiniteScrollRootProps,
} from './infinite-scroll-root.vue'
export {
  default as InfiniteScrollRootProvider,
  type InfiniteScrollRootProviderBaseProps,
  type InfiniteScrollRootProviderProps,
} from './infinite-scroll-root-provider.vue'
export {
  default as InfiniteScrollSentinel,
  type InfiniteScrollSentinelBaseProps,
  type InfiniteScrollSentinelProps,
} from './infinite-scroll-sentinel.vue'
export { infiniteScrollAnatomy } from './infinite-scroll.anatomy.ts'
export { useInfiniteScroll, type UseInfiniteScrollProps, type UseInfiniteScrollReturn } from './use-infinite-scroll.ts'
export { useInfiniteScrollContext, type UseInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export * as InfiniteScroll from './infinite-scroll.ts'
