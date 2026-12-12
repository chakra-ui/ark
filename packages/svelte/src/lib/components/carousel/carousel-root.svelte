<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseCarouselProps } from './use-carousel.svelte.ts'

  export interface CarouselRootBaseProps
    extends Optional<UseCarouselProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface CarouselRootProps extends Assign<HTMLProps<'div'>, CarouselRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useCarousel } from './use-carousel.svelte.ts'
  import { CarouselProvider } from './use-carousel-context.ts'
  import { createSplitProps } from '$lib/utils/create-split-props'

  let { ref = $bindable(null), page = $bindable(), playing = $bindable(), ...props }: CarouselRootProps = $props()
  const providedId = $props.id()

  const [useCarouselProps, localProps] = $derived(
    createSplitProps<Optional<UseCarouselProps, 'id'>>()(props, [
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
    ]),
  )

  const resolvedProps = $derived<UseCarouselProps>({
    ...useCarouselProps,
    id: useCarouselProps.id ?? providedId,
    page,
    onPageChange(details) {
      useCarouselProps.onPageChange?.(details)
      if (page !== undefined) page = details.page
    },
    playing,
    onPlayingChange(details) {
      useCarouselProps.onPlayingChange?.(details)
      if (playing !== undefined) playing = details.playing
    },
  })

  const carousel = useCarousel(() => resolvedProps)
  const mergedProps = $derived(mergeProps(carousel().getRootProps(), localProps))

  CarouselProvider(carousel)
</script>

<Ark as="div" bind:ref {...mergedProps} />
