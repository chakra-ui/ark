import { useAsyncList } from '@ark-ui/react/collection'
import { InfiniteScroll } from '@ark-ui/react/infinite-scroll'
import { ScrollArea, useStickToBottom } from '@ark-ui/react/scroll-area'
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
      count={list.items.length}
      hasMore={list.hasMore}
      loading={list.isLoading}
      onLoadMore={() => list.loadMore()}
    >
      <ScrollArea.Root className={styles.Root}>
        <ScrollArea.Viewport className={styles.Viewport} ref={stickToBottom.viewportRef}>
          <ScrollArea.Content ref={stickToBottom.contentRef}>
            <InfiniteScroll.Sentinel />
            <InfiniteScroll.Indicator type="loading" className={styles.Indicator}>
              Loading older messages...
            </InfiniteScroll.Indicator>
            <InfiniteScroll.Indicator type="complete" className={styles.Indicator}>
              Start of the conversation
            </InfiniteScroll.Indicator>
            <ul className={styles.List}>
              {[...list.items].reverse().map((message) => (
                <li key={message} className={styles.Item}>
                  {message}
                </li>
              ))}
            </ul>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar className={styles.Scrollbar}>
          <ScrollArea.Thumb className={styles.Thumb} />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </InfiniteScroll.Root>
  )
}
