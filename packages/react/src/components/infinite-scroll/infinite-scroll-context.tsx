'use client'

import type { ReactNode } from 'react'
import { type UseInfiniteScrollContext, useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollContextProps {
  children: (context: UseInfiniteScrollContext) => ReactNode
}

export const InfiniteScrollContext = (props: InfiniteScrollContextProps) => props.children(useInfiniteScrollContext())
