import type { JSX } from '@solidjs/web'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type UseInfiniteScrollProps, useInfiniteScroll } from './use-infinite-scroll.ts'
import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollRootBaseProps extends UseInfiniteScrollProps {}
export interface InfiniteScrollRootProps extends InfiniteScrollRootBaseProps {
  children?: JSX.Element
}

export const InfiniteScrollRoot = (props: InfiniteScrollRootProps) => {
  const [localProps, infiniteScrollProps] = createSplitProps<{ children?: JSX.Element }>()(props, ['children'])
  const infiniteScroll = useInfiniteScroll(infiniteScrollProps)

  return <InfiniteScrollProvider value={infiniteScroll}>{localProps.children}</InfiniteScrollProvider>
}
