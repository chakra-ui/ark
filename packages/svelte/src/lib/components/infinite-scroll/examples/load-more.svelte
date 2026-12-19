<script lang="ts">
  import { useAsyncList } from '@ark-ui/svelte/collection'
  import { InfiniteScroll } from '@ark-ui/svelte/infinite-scroll'
  import { ScrollArea } from '@ark-ui/svelte/scroll-area'
  import button from 'styles/button.module.css'
  import styles from 'styles/infinite-scroll.module.css'

  const PAGE_SIZE = 20
  const TOTAL = 80

  const fetchPage = (page: number) =>
    new Promise<string[]>((resolve) => {
      const start = (page - 1) * PAGE_SIZE
      setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
    })

  let autoLoad = $state(false)

  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })
</script>

<div class="stack">
  <label class="hstack">
    <input type="checkbox" bind:checked={autoLoad} />
    Load on scroll
  </label>
  <InfiniteScroll.Root
    disabled={!autoLoad}
    count={list().items.length}
    hasMore={list().hasMore}
    loading={list().isLoading}
    onLoadMore={() => list().loadMore()}
  >
    <ScrollArea.Root class={styles.Root}>
      <ScrollArea.Viewport class={styles.Viewport}>
        <ScrollArea.Content>
          <ul class={styles.List}>
            {#each list().items as item (item)}
              <li class={styles.Item}>{item}</li>
            {/each}
          </ul>
          <InfiniteScroll.Sentinel />
          <InfiniteScroll.Context>
            {#snippet render(infiniteScroll)}
              <div class={styles.Footer}>
                {#if infiniteScroll().hasMore}
                  <button
                    type="button"
                    class={button.Root}
                    disabled={infiniteScroll().loading}
                    onclick={() => infiniteScroll().loadMore()}
                  >
                    {infiniteScroll().loading ? 'Loading...' : 'Load more'}
                  </button>
                {:else}
                  You're all caught up
                {/if}
              </div>
            {/snippet}
          </InfiniteScroll.Context>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar class={styles.Scrollbar}>
        <ScrollArea.Thumb class={styles.Thumb} />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  </InfiniteScroll.Root>
</div>
