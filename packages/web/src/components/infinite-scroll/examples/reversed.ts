import { createAsyncList } from '@ark-ui/web/async-list'
import '@ark-ui/web/infinite-scroll'
import '@ark-ui/web/scroll-area'

import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 15
const TOTAL = 75

const fetchOlderMessages = (page: number) =>
  new Promise<string[]>((resolve) => {
    const newest = TOTAL - (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Message ${newest - index}`)), 600)
  })

const listItem = (text: string) => {
  const node = document.createElement('li')
  node.className = styles.Item
  node.textContent = text
  return node
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-infinite-scroll count="0" edge="start">
    <ark-scroll-area class="${styles.Root}">
      <ark-scroll-area-viewport class="${styles.Viewport}">
        <ark-scroll-area-content>
          <ark-infinite-scroll-sentinel></ark-infinite-scroll-sentinel>
          <ark-infinite-scroll-indicator type="loading" class="${styles.Indicator}">Loading older messages...</ark-infinite-scroll-indicator>
          <ark-infinite-scroll-indicator type="complete" class="${styles.Indicator}">Start of the conversation</ark-infinite-scroll-indicator>
          <ul class="${styles.List}"></ul>
        </ark-scroll-area-content>
      </ark-scroll-area-viewport>
      <ark-scroll-area-scrollbar class="${styles.Scrollbar}">
        <ark-scroll-area-thumb class="${styles.Thumb}"></ark-scroll-area-thumb>
      </ark-scroll-area-scrollbar>
    </ark-scroll-area>
  </ark-infinite-scroll>`

  const infiniteScroll = root.querySelector('ark-infinite-scroll')!
  const viewport = root.querySelector('ark-scroll-area-viewport')!
  const listEl = root.querySelector('ul')!
  let scrolledToBottom = false

  const list = createAsyncList<string>({
    autoReload: true,
    async load({ cursor }) {
      const page = cursor ? Number(cursor) : 1
      const items = await fetchOlderMessages(page)
      return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
    },
  })

  const render = () => {
    listEl.replaceChildren(...[...list.items].reverse().map(listItem))
    infiniteScroll.setAttribute('count', String(list.items.length))
    infiniteScroll.setAttribute('has-more', String(list.hasMore))
    infiniteScroll.setAttribute('loading', String(list.isLoading))
    if (!scrolledToBottom && list.items.length > 0) {
      scrolledToBottom = true
      requestAnimationFrame(() => {
        viewport.scrollTop = viewport.scrollHeight
      })
    }
  }

  infiniteScroll.addEventListener('loadmore', () => list.loadMore())
  list.subscribe(render)
  render()
}
