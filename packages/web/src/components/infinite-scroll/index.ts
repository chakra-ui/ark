import type { Api, LoadMoreDetails, Props } from '@zag-js/infinite-scroll'

import type { ActionMethods, RootElement } from '../../utils/define.js'
import type { InputSource } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type { InfiniteScrollIndicator, InfiniteScrollSentinel } from './parts.js'

export type {
  Api as InfiniteScrollApi,
  Edge as InfiniteScrollEdge,
  LoadMoreDetails as InfiniteScrollLoadMoreDetails,
  LoadMoreReason as InfiniteScrollLoadMoreReason,
  Status as InfiniteScrollStatus,
} from '@zag-js/infinite-scroll'

export interface InfiniteScrollElement
  extends
    ActionMethods<Api, 'loadMore' | 'reset'>,
    RootElement<Api, Props>,
    Pick<Props, 'ids' | 'translations' | 'scrollEl' | 'onLoadMore'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-infinite-scroll': InfiniteScrollElement
    'ark-infinite-scroll-sentinel': InstanceType<typeof InfiniteScrollSentinel>
    'ark-infinite-scroll-indicator': InstanceType<typeof InfiniteScrollIndicator>
  }
}

export interface InfiniteScrollEventMap {
  loadmore: CustomEvent<LoadMoreDetails & { source: InputSource }>
}
