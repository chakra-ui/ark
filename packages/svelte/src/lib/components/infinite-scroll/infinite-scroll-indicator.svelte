<script module lang="ts">
  import type { IndicatorProps } from '@zag-js/infinite-scroll'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface InfiniteScrollIndicatorBaseProps extends IndicatorProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface InfiniteScrollIndicatorProps extends Assign<HTMLProps<'div'>, InfiniteScrollIndicatorBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

  let { ref = $bindable(null), type, ...props }: InfiniteScrollIndicatorProps = $props()

  const infiniteScroll = useInfiniteScrollContext()
  const mergedProps = $derived(mergeProps(infiniteScroll().getIndicatorProps({ type }), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
