'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { type UseScrollAreaProps, useScrollArea } from './use-scroll-area.ts'
import { ScrollAreaProvider } from './use-scroll-area-context.ts'

export interface ScrollAreaRootBaseProps extends UseScrollAreaProps, PolymorphicProps {}
export interface ScrollAreaRootProps extends HTMLProps<'div'>, ScrollAreaRootBaseProps {}

const splitRootProps = createSplitProps<UseScrollAreaProps>()

export const ScrollAreaRoot = forwardRef<HTMLDivElement, ScrollAreaRootProps>((props, ref) => {
  const [useScrollAreaProps, localProps] = splitRootProps(props, ['edgeThreshold', 'id', 'ids', 'orientation'])
  const scrollArea = useScrollArea(useScrollAreaProps)
  const mergedProps = mergeProps(scrollArea.getRootProps(), localProps)

  return (
    <ScrollAreaProvider value={scrollArea}>
      <ark.div {...mergedProps} ref={ref} />
    </ScrollAreaProvider>
  )
})

ScrollAreaRoot.displayName = 'ScrollAreaRoot'
