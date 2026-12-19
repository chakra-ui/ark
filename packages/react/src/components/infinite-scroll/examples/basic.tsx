import { useAsyncList } from '@ark-ui/react/collection'
import { InfiniteScroll } from '@ark-ui/react/infinite-scroll'
import { ScrollArea } from '@ark-ui/react/scroll-area'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 20
const TOTAL = 100

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
  })

export const Basic = () => {
  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  return (
    <InfiniteScroll.Root
      count={list.items.length}
      hasMore={list.hasMore}
      loading={list.isLoading}
      onLoadMore={() => list.loadMore()}
    >
      <ScrollArea.Root className={styles.Root}>
        <ScrollArea.Viewport className={styles.Viewport}>
          <ScrollArea.Content>
            <ul className={styles.List}>
              {list.items.map((item) => (
                <li key={item} className={styles.Item}>
                  {item}
                </li>
              ))}
            </ul>
            <InfiniteScroll.Sentinel />
            <InfiniteScroll.Indicator type="loading" className={styles.Indicator}>
              Loading more...
            </InfiniteScroll.Indicator>
            <InfiniteScroll.Indicator type="complete" className={styles.Indicator}>
              You're all caught up
            </InfiniteScroll.Indicator>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar className={styles.Scrollbar}>
          <ScrollArea.Thumb className={styles.Thumb} />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </InfiniteScroll.Root>
  )
}
