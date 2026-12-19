'use client'
import { useAsyncList } from '@ark-ui/react/collection'
import { InfiniteScroll } from '@ark-ui/react/infinite-scroll'
import { ScrollArea } from '@ark-ui/react/scroll-area'
import { css } from 'styled-system/css'

const PAGE_SIZE = 10
const TOTAL = 50

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 500)
  })

export const Demo = () => {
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
      <ScrollArea.Root className={css({ width: '20rem', maxWidth: 'calc(100vw - 4rem)', height: '14rem' })}>
        <ScrollArea.Viewport
          className={css({
            height: '100%',
            borderWidth: '1px',
            borderRadius: 'l2',
            bg: 'bg.default',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          })}
        >
          <ScrollArea.Content>
            <ul className={css({ px: '4', py: '2' })}>
              {list.items.map((item) => (
                <li key={item} className={css({ py: '2', textStyle: 'sm', borderBottomWidth: '1px' })}>
                  {item}
                </li>
              ))}
            </ul>
            <InfiniteScroll.Sentinel />
            <InfiniteScroll.Indicator
              type="loading"
              className={css({ p: '3', textAlign: 'center', textStyle: 'xs', color: 'fg.muted' })}
            >
              Loading more...
            </InfiniteScroll.Indicator>
            <InfiniteScroll.Indicator
              type="complete"
              className={css({ p: '3', textAlign: 'center', textStyle: 'xs', color: 'fg.muted' })}
            >
              You're all caught up
            </InfiniteScroll.Indicator>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </InfiniteScroll.Root>
  )
}
