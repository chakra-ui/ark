import { createAsyncList } from '@ark-ui/web/async-list'
import '@ark-ui/web/infinite-scroll'
import '@ark-ui/web/scroll-area'

import button from 'styles/button.module.css'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 20
const TOTAL = 80

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
  })

const listItem = (text: string) => {
  const node = document.createElement('li')
  node.className = styles.Item
  node.textContent = text
  return node
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <label class="hstack">
      <input type="checkbox" />
      Load on scroll
    </label>
    <ark-infinite-scroll count="0" disabled>
      <ark-scroll-area class="${styles.Root}">
        <ark-scroll-area-viewport class="${styles.Viewport}">
          <ark-scroll-area-content>
            <ul class="${styles.List}"></ul>
            <ark-infinite-scroll-sentinel></ark-infinite-scroll-sentinel>
            <div class="${styles.Footer}">
              <button type="button" class="${button.Root}">Load more</button>
            </div>
          </ark-scroll-area-content>
        </ark-scroll-area-viewport>
        <ark-scroll-area-scrollbar class="${styles.Scrollbar}">
          <ark-scroll-area-thumb class="${styles.Thumb}"></ark-scroll-area-thumb>
        </ark-scroll-area-scrollbar>
      </ark-scroll-area>
    </ark-infinite-scroll>
  </div>`

  const infiniteScroll = root.querySelector('ark-infinite-scroll')!
  const listEl = root.querySelector('ul')!
  const autoLoad = root.querySelector<HTMLInputElement>('input[type=checkbox]')!
  const footer = root.querySelector<HTMLElement>(`.${styles.Footer}`)!
  const loadButton = footer.querySelector('button')!

  const list = createAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchPage(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  const render = () => {
    listEl.replaceChildren(...list.items.map(listItem))
    infiniteScroll.setAttribute('count', String(list.items.length))
    infiniteScroll.setAttribute('has-more', String(list.hasMore))
    infiniteScroll.setAttribute('loading', String(list.isLoading))
    loadButton.disabled = list.isLoading
    loadButton.textContent = list.isLoading ? 'Loading...' : 'Load more'
    footer.replaceChildren(list.hasMore ? loadButton : "You're all caught up")
  }

  autoLoad.addEventListener('change', () => infiniteScroll.toggleAttribute('disabled', !autoLoad.checked))
  loadButton.addEventListener('click', () => infiniteScroll.loadMore())
  infiniteScroll.addEventListener('loadmore', () => list.loadMore())
  list.subscribe(render)
  render()
}
