import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollSentinelBaseProps extends PolymorphicProps<'div'> {}
export interface InfiniteScrollSentinelProps extends Assign<HTMLProps<'div'>, InfiniteScrollSentinelBaseProps> {}

export const InfiniteScrollSentinel = (props: InfiniteScrollSentinelProps) => {
  const infiniteScroll = useInfiniteScrollContext()
  const mergedProps = mergeProps(() => infiniteScroll().getSentinelProps(), props)

  return <ark.div {...mergedProps} />
}
