'use client'

import type { ReactNode } from 'react'
import { type UseInfiniteScrollProps, useInfiniteScroll } from './use-infinite-scroll.ts'
import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollRootBaseProps extends UseInfiniteScrollProps {}
export interface InfiniteScrollRootProps extends InfiniteScrollRootBaseProps {
  children?: ReactNode | undefined
}

export const InfiniteScrollRoot = (props: InfiniteScrollRootProps) => {
  const { children, ...localProps } = props
  const infiniteScroll = useInfiniteScroll(localProps)

  return <InfiniteScrollProvider value={infiniteScroll}>{children}</InfiniteScrollProvider>
}
