import type { IndicatorProps } from '@zag-js/infinite-scroll'
import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollIndicatorBaseProps extends IndicatorProps, PolymorphicProps<'div'> {}
export interface InfiniteScrollIndicatorProps extends Assign<HTMLProps<'div'>, InfiniteScrollIndicatorBaseProps> {}

const splitIndicatorProps = createSplitProps<IndicatorProps>()

export const InfiniteScrollIndicator = (props: InfiniteScrollIndicatorProps) => {
  const [indicatorProps, localProps] = splitIndicatorProps(props, ['type'])
  const infiniteScroll = useInfiniteScrollContext()
  const mergedProps = mergeProps(() => infiniteScroll().getIndicatorProps(indicatorProps), localProps)

  return <ark.div {...mergedProps} />
}
