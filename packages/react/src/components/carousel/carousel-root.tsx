'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { type UseCarouselProps, useCarousel } from './use-carousel.ts'
import { CarouselProvider } from './use-carousel-context.ts'

export interface CarouselRootBaseProps extends UseCarouselProps, PolymorphicProps {}
export interface CarouselRootProps extends HTMLProps<'div'>, CarouselRootBaseProps {}

const splitRootProps = createSplitProps<UseCarouselProps>()

export const CarouselRoot = forwardRef<HTMLDivElement, CarouselRootProps>((props, ref) => {
  const [useCarouselProps, localProps] = splitRootProps(props, [
    'allowMouseDrag',
    'autoPlay',
    'autoSize',
    'count',
    'defaultPage',
    'defaultPlaying',
    'id',
    'ids',
    'inViewThreshold',
    'loop',
    'onDragStatusChange',
    'onPageChange',
    'onPlayingChange',
    'orientation',
    'page',
    'playing',
    'slidesPerMove',
    'slidesPerPage',
    'snapType',
    'spacing',
    'translations',
  ])
  const carousel = useCarousel(useCarouselProps)
  const mergedProps = mergeProps(carousel.getRootProps(), localProps)

  return (
    <CarouselProvider value={carousel}>
      <ark.div {...mergedProps} ref={ref} />
    </CarouselProvider>
  )
})

CarouselRoot.displayName = 'CarouselRoot'
