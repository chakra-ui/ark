import { useAsyncList } from '@ark-ui/react/collection'
import { InfiniteScroll } from '@ark-ui/react/infinite-scroll'
import { ScrollArea } from '@ark-ui/react/scroll-area'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 20
const TOTAL = 80

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
  })

export const LoadMore = () => {
  const [autoLoad, setAutoLoad] = useState(false)

  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  return (
    <div className="stack">
      <label className="hstack">
        <input type="checkbox" checked={autoLoad} onChange={(e) => setAutoLoad(e.target.checked)} />
        Load on scroll
      </label>
      <InfiniteScroll.Root
        disabled={!autoLoad}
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
              <InfiniteScroll.Context>
                {(infiniteScroll) => (
                  <div className={styles.Footer}>
                    {infiniteScroll.hasMore ? (
                      <button
                        type="button"
                        className={button.Root}
                        disabled={infiniteScroll.loading}
                        onClick={infiniteScroll.loadMore}
                      >
                        {infiniteScroll.loading ? 'Loading...' : 'Load more'}
                      </button>
                    ) : (
                      "You're all caught up"
                    )}
                  </div>
                )}
              </InfiniteScroll.Context>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar className={styles.Scrollbar}>
            <ScrollArea.Thumb className={styles.Thumb} />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </InfiniteScroll.Root>
    </div>
  )
}
