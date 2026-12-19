import { useAsyncList } from '@ark-ui/react/collection'
import { InfiniteScroll, useInfiniteScroll } from '@ark-ui/react/infinite-scroll'
import { ScrollArea } from '@ark-ui/react/scroll-area'
import button from 'styles/button.module.css'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 20
const TOTAL = 60

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
  })

export const RootProvider = () => {
  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  const infiniteScroll = useInfiniteScroll({
    count: list.items.length,
    hasMore: list.hasMore,
    loading: list.isLoading,
    onLoadMore: () => list.loadMore(),
  })

  return (
    <div className="stack">
      <button type="button" className={button.Root} onClick={() => list.reload()}>
        Reload ({list.items.length} loaded)
      </button>
      <InfiniteScroll.RootProvider value={infiniteScroll}>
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
        </ScrollArea.Root>
      </InfiniteScroll.RootProvider>
    </div>
  )
}
