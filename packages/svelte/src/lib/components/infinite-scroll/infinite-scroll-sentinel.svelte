<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface InfiniteScrollSentinelBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface InfiniteScrollSentinelProps extends Assign<HTMLProps<'div'>, InfiniteScrollSentinelBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

  let { ref = $bindable(null), ...props }: InfiniteScrollSentinelProps = $props()

  const infiniteScroll = useInfiniteScrollContext()
  const mergedProps = $derived(mergeProps(infiniteScroll().getSentinelProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
