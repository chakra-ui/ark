import * as infiniteScroll from '@zag-js/infinite-scroll'

import { controlled, num, str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { emit } from '../../utils/events.js'
import type { InfiniteScrollElement } from './index.js'
import { root } from './shared.js'

defineRoot<infiniteScroll.Api>({
  tag: root,
  machine: infiniteScroll.machine,
  connect: infiniteScroll.connect,

  attributes: ['count', 'has-more', 'loading', 'edge', 'orientation', 'offset', 'disabled'],
  properties: ['ids', 'translations', 'scrollEl'],
  ownProperties: ['onLoadMore'],

  actions: {
    loadMore: (api) => api.loadMore(),
    reset: (api) => api.reset(),
  },

  props: (el) => {
    const offset = str(el, 'offset')
    return {
      count: num(el, 'count') ?? 0,
      hasMore: el.getAttribute('has-more') !== 'false',
      loading: controlled(el, 'loading'),
      edge: str<infiniteScroll.Edge>(el, 'edge'),
      orientation: str<'horizontal' | 'vertical'>(el, 'orientation'),
      offset: offset == null || offset === '' || Number.isNaN(Number(offset)) ? offset || undefined : Number(offset),
      disabled: el.hasAttribute('disabled'),
      onLoadMore(details: infiniteScroll.LoadMoreDetails) {
        emit(el, 'loadmore', details)
        return (el as unknown as InfiniteScrollElement).onLoadMore?.(details)
      },
    }
  },
})
