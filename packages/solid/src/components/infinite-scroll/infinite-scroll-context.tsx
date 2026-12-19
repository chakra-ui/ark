import type { JSX } from '@solidjs/web'
import { type UseInfiniteScrollContext, useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollContextProps {
  children: (context: UseInfiniteScrollContext) => JSX.Element
}

export function InfiniteScrollContext(props: InfiniteScrollContextProps) {
  return props.children(useInfiniteScrollContext())
}
