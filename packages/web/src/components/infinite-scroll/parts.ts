import type * as infiniteScroll from '@zag-js/infinite-scroll'

import { definePart } from '../../utils/define.js'
import { root } from './shared.js'

const indicatorType = (el: HTMLElement): infiniteScroll.IndicatorProps['type'] =>
  el.getAttribute('type') === 'complete' ? 'complete' : 'loading'

export const InfiniteScrollSentinel = definePart<infiniteScroll.Api>({
  tag: 'ark-infinite-scroll-sentinel',
  root,
  props: (api) => api.getSentinelProps(),
})

export const InfiniteScrollIndicator = definePart<infiniteScroll.Api>({
  tag: 'ark-infinite-scroll-indicator',
  root,
  attributes: ['type'],
  props: (api, el) => api.getIndicatorProps({ type: indicatorType(el) }),
})
