import { useAsyncList } from '@ark-ui/solid/collection'
import { InfiniteScroll } from '@ark-ui/solid/infinite-scroll'
import { ScrollArea } from '@ark-ui/solid/scroll-area'
import { For, Show, createSignal } from 'solid-js'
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
  const [autoLoad, setAutoLoad] = createSignal(false)

  const list = useAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  return (
    <div class="stack">
      <label class="hstack">
        <input type="checkbox" checked={autoLoad()} onChange={(e) => setAutoLoad(e.currentTarget.checked)} />
        Load on scroll
      </label>
      <InfiniteScroll.Root
        disabled={!autoLoad()}
        count={list().items.length}
        hasMore={list().hasMore}
        loading={list().isLoading}
        onLoadMore={() => list().loadMore()}
      >
        <ScrollArea.Root class={styles.Root}>
          <ScrollArea.Viewport class={styles.Viewport}>
            <ScrollArea.Content>
              <ul class={styles.List}>
                <For each={list().items}>{(item) => <li class={styles.Item}>{item}</li>}</For>
              </ul>
              <InfiniteScroll.Sentinel />
              <InfiniteScroll.Context>
                {(infiniteScroll) => (
                  <div class={styles.Footer}>
                    <Show when={infiniteScroll().hasMore} fallback="You're all caught up">
                      <button
                        type="button"
                        class={button.Root}
                        disabled={infiniteScroll().loading}
                        onClick={() => infiniteScroll().loadMore()}
                      >
                        {infiniteScroll().loading ? 'Loading...' : 'Load more'}
                      </button>
                    </Show>
                  </div>
                )}
              </InfiniteScroll.Context>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar class={styles.Scrollbar}>
            <ScrollArea.Thumb class={styles.Thumb} />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </InfiniteScroll.Root>
    </div>
  )
}
