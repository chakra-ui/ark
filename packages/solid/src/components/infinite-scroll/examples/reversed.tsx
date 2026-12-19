import { useAsyncList } from '@ark-ui/solid/collection'
import { InfiniteScroll } from '@ark-ui/solid/infinite-scroll'
import { ScrollArea, useStickToBottom } from '@ark-ui/solid/scroll-area'
import { For } from 'solid-js'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 15
const TOTAL = 75

const fetchOlderMessages = (page: number) =>
  new Promise<string[]>((resolve) => {
    const newest = TOTAL - (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Message ${newest - index}`)), 600)
  })

export const Reversed = () => {
  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchOlderMessages(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  const stickToBottom = useStickToBottom()

  return (
    <InfiniteScroll.Root
      edge="start"
      count={list().items.length}
      hasMore={list().hasMore}
      loading={list().isLoading}
      onLoadMore={() => list().loadMore()}
    >
      <ScrollArea.Root class={styles.Root}>
        <ScrollArea.Viewport class={styles.Viewport} ref={stickToBottom().viewportRef}>
          <ScrollArea.Content ref={stickToBottom().contentRef}>
            <InfiniteScroll.Sentinel />
            <InfiniteScroll.Indicator type="loading" class={styles.Indicator}>
              Loading older messages...
            </InfiniteScroll.Indicator>
            <InfiniteScroll.Indicator type="complete" class={styles.Indicator}>
              Start of the conversation
            </InfiniteScroll.Indicator>
            <ul class={styles.List}>
              <For each={[...list().items].reverse()}>{(message) => <li class={styles.Item}>{message}</li>}</For>
            </ul>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar class={styles.Scrollbar}>
          <ScrollArea.Thumb class={styles.Thumb} />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </InfiniteScroll.Root>
  )
}
