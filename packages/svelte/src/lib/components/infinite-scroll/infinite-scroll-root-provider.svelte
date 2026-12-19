<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { UseInfiniteScrollReturn } from './use-infinite-scroll.svelte.ts'

  interface RootProviderProps {
    value: UseInfiniteScrollReturn
  }

  export interface InfiniteScrollRootProviderBaseProps extends RootProviderProps {}
  export interface InfiniteScrollRootProviderProps extends InfiniteScrollRootProviderBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'

  let { value, children }: InfiniteScrollRootProviderProps = $props()

  InfiniteScrollProvider(() => value())
</script>

{@render children?.()}
