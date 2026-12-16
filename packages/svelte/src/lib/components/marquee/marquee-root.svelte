<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseMarqueeProps } from './use-marquee.svelte.ts'

  export interface MarqueeRootBaseProps
    extends Optional<UseMarqueeProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface MarqueeRootProps extends Assign<HTMLProps<'div'>, MarqueeRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '../../utils/create-split-props.ts'
  import { Ark } from '../factory/index.ts'
  import { MarqueeProvider } from './use-marquee-context.ts'
  import { useMarquee } from './use-marquee.svelte.ts'

  let { ref = $bindable(null), playing = $bindable<boolean>(), ...props }: MarqueeRootProps = $props()
  const providedId = $props.id()

  const [useMarqueeProps, localProps] = $derived(
    createSplitProps<Optional<UseMarqueeProps, 'id'>>()(props, [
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
    ]),
  )

  const resolvedProps = $derived<UseMarqueeProps>({
    ...useMarqueeProps,
    id: useMarqueeProps.id ?? providedId,
    playing,
    onPlayingChange(details) {
      useMarqueeProps.onPlayingChange?.(details)
      if (playing !== undefined) playing = details.playing
    },
  })

  const marquee = useMarquee(() => resolvedProps)
  const mergedProps = $derived(mergeProps(marquee().getRootProps(), localProps))

  MarqueeProvider(marquee)
</script>

<Ark as="div" bind:ref {...mergedProps} />
