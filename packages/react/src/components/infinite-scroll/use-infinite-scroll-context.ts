'use client'

import { createContext } from '../../utils/create-context.ts'
import type { UseInfiniteScrollReturn } from './use-infinite-scroll.ts'

export interface UseInfiniteScrollContext extends UseInfiniteScrollReturn {}

export const [InfiniteScrollProvider, useInfiniteScrollContext] = createContext<UseInfiniteScrollContext>({
  name: 'InfiniteScrollContext',
  hookName: 'useInfiniteScrollContext',
  providerName: '<InfiniteScrollProvider />',
})
