'use client'

import type { IndicatorProps } from '@zag-js/infinite-scroll'
import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollIndicatorBaseProps extends IndicatorProps, PolymorphicProps {}
export interface InfiniteScrollIndicatorProps extends HTMLProps<'div'>, InfiniteScrollIndicatorBaseProps {}

const splitIndicatorProps = createSplitProps<IndicatorProps>()

export const InfiniteScrollIndicator = forwardRef<HTMLDivElement, InfiniteScrollIndicatorProps>((props, ref) => {
  const [indicatorProps, localProps] = splitIndicatorProps(props, ['type'])
  const infiniteScroll = useInfiniteScrollContext()
  const mergedProps = mergeProps(infiniteScroll.getIndicatorProps(indicatorProps), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

InfiniteScrollIndicator.displayName = 'InfiniteScrollIndicator'
