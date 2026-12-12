'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { type UseMarqueeProps, useMarquee } from './use-marquee.ts'
import { MarqueeProvider } from './use-marquee-context.ts'

export interface MarqueeRootBaseProps extends UseMarqueeProps, PolymorphicProps {}
export interface MarqueeRootProps extends HTMLProps<'div'>, MarqueeRootBaseProps {}

const splitRootProps = createSplitProps<UseMarqueeProps>()

export const MarqueeRoot = forwardRef<HTMLDivElement, MarqueeRootProps>((props, ref) => {
  const [useMarqueeProps, localProps] = splitRootProps(props, [
    'autoFill',
    'defaultPlaying',
    'delay',
    'id',
    'ids',
    'loopCount',
    'onComplete',
    'onLoopComplete',
    'onPlayingChange',
    'pauseOnInteraction',
    'playing',
    'reverse',
    'side',
    'spacing',
    'speed',
    'translations',
  ])
  const marqueeApi = useMarquee(useMarqueeProps)
  const mergedProps = mergeProps(marqueeApi.getRootProps(), localProps)

  return (
    <MarqueeProvider value={marqueeApi}>
      <ark.div {...mergedProps} ref={ref} />
    </MarqueeProvider>
  )
})

MarqueeRoot.displayName = 'MarqueeRoot'
