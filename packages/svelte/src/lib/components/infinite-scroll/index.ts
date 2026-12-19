export type {
  Edge as InfiniteScrollEdge,
  LoadMoreDetails as InfiniteScrollLoadMoreDetails,
  LoadMoreReason as InfiniteScrollLoadMoreReason,
  Status as InfiniteScrollStatus,
} from '@zag-js/infinite-scroll'
export { default as InfiniteScrollContext, type InfiniteScrollContextProps } from './infinite-scroll-context.svelte'
export {
  default as InfiniteScrollIndicator,
  type InfiniteScrollIndicatorBaseProps,
  type InfiniteScrollIndicatorProps,
} from './infinite-scroll-indicator.svelte'
export {
  default as InfiniteScrollRoot,
  type InfiniteScrollRootBaseProps,
  type InfiniteScrollRootProps,
} from './infinite-scroll-root.svelte'
export {
  default as InfiniteScrollRootProvider,
  type InfiniteScrollRootProviderBaseProps,
  type InfiniteScrollRootProviderProps,
} from './infinite-scroll-root-provider.svelte'
export {
  default as InfiniteScrollSentinel,
  type InfiniteScrollSentinelBaseProps,
  type InfiniteScrollSentinelProps,
} from './infinite-scroll-sentinel.svelte'
export { infiniteScrollAnatomy } from './infinite-scroll.anatomy.ts'
export {
  useInfiniteScroll,
  type UseInfiniteScrollProps,
  type UseInfiniteScrollReturn,
} from './use-infinite-scroll.svelte.ts'
export { useInfiniteScrollContext, type UseInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export * as InfiniteScroll from './infinite-scroll.ts'
