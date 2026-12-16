<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface CarouselViewportBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface CarouselViewportProps extends Assign<HTMLProps<'div'>, CarouselViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useCarouselContext } from './use-carousel-context.ts'

  let { ref = $bindable(null), ...props }: CarouselViewportProps = $props()

  const carousel = useCarouselContext()
  const mergedProps = $derived(mergeProps(carousel().getViewportProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
