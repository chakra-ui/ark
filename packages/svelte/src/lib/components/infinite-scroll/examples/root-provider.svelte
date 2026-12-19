<script lang="ts">
  import { useAsyncList } from '@ark-ui/svelte/collection'
  import { InfiniteScroll, useInfiniteScroll } from '@ark-ui/svelte/infinite-scroll'
  import { ScrollArea } from '@ark-ui/svelte/scroll-area'
  import button from 'styles/button.module.css'
  import styles from 'styles/infinite-scroll.module.css'

  const PAGE_SIZE = 20
  const TOTAL = 60

  const fetchPage = (page: number) =>
    new Promise<string[]>((resolve) => {
      const start = (page - 1) * PAGE_SIZE
      setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
    })

  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  const id = $props.id()
  const infiniteScroll = useInfiniteScroll(() => ({
    id,
    count: list().items.length,
    hasMore: list().hasMore,
    loading: list().isLoading,
    onLoadMore: () => list().loadMore(),
  }))
</script>

<div class="stack">
  <button type="button" class={button.Root} onclick={() => list().reload()}>
    Reload ({list().items.length} loaded)
  </button>
  <InfiniteScroll.RootProvider value={infiniteScroll}>
    <ScrollArea.Root class={styles.Root}>
      <ScrollArea.Viewport class={styles.Viewport}>
        <ScrollArea.Content>
          <ul class={styles.List}>
            {#each list().items as item (item)}
              <li class={styles.Item}>{item}</li>
            {/each}
          </ul>
          <InfiniteScroll.Sentinel />
          <InfiniteScroll.Indicator type="loading" class={styles.Indicator}>Loading more...</InfiniteScroll.Indicator>
          <InfiniteScroll.Indicator type="complete" class={styles.Indicator}>
            You're all caught up
          </InfiniteScroll.Indicator>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
    </ScrollArea.Root>
  </InfiniteScroll.RootProvider>
</div>
