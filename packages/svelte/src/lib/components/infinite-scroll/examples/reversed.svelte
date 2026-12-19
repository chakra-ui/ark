<script lang="ts">
  import { useAsyncList } from '@ark-ui/svelte/collection'
  import { InfiniteScroll } from '@ark-ui/svelte/infinite-scroll'
  import { ScrollArea, useStickToBottom } from '@ark-ui/svelte/scroll-area'
  import styles from 'styles/infinite-scroll.module.css'

  const PAGE_SIZE = 15
  const TOTAL = 75

  const fetchOlderMessages = (page: number) =>
    new Promise<string[]>((resolve) => {
      const newest = TOTAL - (page - 1) * PAGE_SIZE
      setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Message ${newest - index}`)), 600)
    })

  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchOlderMessages(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  const stickToBottom = useStickToBottom()
</script>

<InfiniteScroll.Root
  edge="start"
  count={list().items.length}
  hasMore={list().hasMore}
  loading={list().isLoading}
  onLoadMore={() => list().loadMore()}
>
  <ScrollArea.Root class={styles.Root}>
    <ScrollArea.Viewport class={styles.Viewport} {@attach stickToBottom().viewportRef}>
      <ScrollArea.Content {@attach stickToBottom().contentRef}>
        <InfiniteScroll.Sentinel />
        <InfiniteScroll.Indicator type="loading" class={styles.Indicator}>
          Loading older messages...
        </InfiniteScroll.Indicator>
        <InfiniteScroll.Indicator type="complete" class={styles.Indicator}>
          Start of the conversation
        </InfiniteScroll.Indicator>
        <ul class={styles.List}>
          {#each [...list().items].reverse() as message (message)}
            <li class={styles.Item}>{message}</li>
          {/each}
        </ul>
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar class={styles.Scrollbar}>
      <ScrollArea.Thumb class={styles.Thumb} />
    </ScrollArea.Scrollbar>
  </ScrollArea.Root>
</InfiniteScroll.Root>
