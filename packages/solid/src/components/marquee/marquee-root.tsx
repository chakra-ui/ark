import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UseMarqueeProps, useMarquee } from './use-marquee.ts'
import { MarqueeProvider } from './use-marquee-context.ts'

export interface MarqueeRootBaseProps extends UseMarqueeProps, PolymorphicProps<'div'> {}
export interface MarqueeRootProps extends HTMLProps<'div'>, MarqueeRootBaseProps {}

export const MarqueeRoot = (props: MarqueeRootProps) => {
  const [useMarqueeProps, localProps] = createSplitProps<UseMarqueeProps>()(props, [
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

  const context = useMarquee(useMarqueeProps)
  const mergedProps = mergeProps(() => context().getRootProps(), localProps)

  return (
    <MarqueeProvider value={context}>
      <ark.div {...mergedProps} />
    </MarqueeProvider>
  )
}
