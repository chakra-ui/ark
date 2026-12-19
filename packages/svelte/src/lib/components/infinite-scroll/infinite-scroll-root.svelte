<script module lang="ts">
  import type { Optional } from '$lib/types'
  import type { Snippet } from 'svelte'
  import type { UseInfiniteScrollProps } from './use-infinite-scroll.svelte.ts'

  export interface InfiniteScrollRootBaseProps extends Optional<UseInfiniteScrollProps, 'id'> {}
  export interface InfiniteScrollRootProps extends InfiniteScrollRootBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'
  import { useInfiniteScroll } from './use-infinite-scroll.svelte.ts'

  let { children, ...props }: InfiniteScrollRootProps = $props()

  const providedId = $props.id()

  const infiniteScroll = useInfiniteScroll(() => ({ ...props, id: props.id ?? providedId }))

  InfiniteScrollProvider(infiniteScroll)
</script>

{@render children?.()}
