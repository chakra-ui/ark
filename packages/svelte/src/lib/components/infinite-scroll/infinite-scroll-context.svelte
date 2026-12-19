<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { UseInfiniteScrollContext } from './use-infinite-scroll-context.ts'

  export interface InfiniteScrollContextProps {
    render: Snippet<[UseInfiniteScrollContext]>
  }
</script>

<script lang="ts">
  import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

  let { render }: InfiniteScrollContextProps = $props()

  const context = useInfiniteScrollContext()
</script>

{@render render(context)}
