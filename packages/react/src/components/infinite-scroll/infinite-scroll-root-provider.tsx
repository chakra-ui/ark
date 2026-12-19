'use client'

import type { ReactNode } from 'react'
import type { UseInfiniteScrollReturn } from './use-infinite-scroll.ts'
import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'

interface RootProviderProps {
  value: UseInfiniteScrollReturn
}

export interface InfiniteScrollRootProviderBaseProps extends RootProviderProps {}
export interface InfiniteScrollRootProviderProps extends InfiniteScrollRootProviderBaseProps {
  children?: ReactNode | undefined
}

export const InfiniteScrollRootProvider = (props: InfiniteScrollRootProviderProps) => (
  <InfiniteScrollProvider value={props.value}>{props.children}</InfiniteScrollProvider>
)
