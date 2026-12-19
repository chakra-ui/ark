import type { Accessor } from '$lib/types.js'
import type * as infiniteScroll from '@zag-js/infinite-scroll'
import type { PropTypes } from '@zag-js/svelte'
import { createContext } from '../../utils/create-context.js'

export interface UseInfiniteScrollContext extends Accessor<infiniteScroll.Api<PropTypes>> {}

export const [InfiniteScrollProvider, useInfiniteScrollContext] = createContext<UseInfiniteScrollContext>({
  name: 'InfiniteScrollContext',
  hookName: 'useInfiniteScrollContext',
  providerName: '<InfiniteScrollProvider />',
})
