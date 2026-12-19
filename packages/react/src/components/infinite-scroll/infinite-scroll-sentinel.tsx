'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollSentinelBaseProps extends PolymorphicProps {}
export interface InfiniteScrollSentinelProps extends HTMLProps<'div'>, InfiniteScrollSentinelBaseProps {}

export const InfiniteScrollSentinel = forwardRef<HTMLDivElement, InfiniteScrollSentinelProps>((props, ref) => {
  const infiniteScroll = useInfiniteScrollContext()
  const mergedProps = mergeProps(infiniteScroll.getSentinelProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

InfiniteScrollSentinel.displayName = 'InfiniteScrollSentinel'
