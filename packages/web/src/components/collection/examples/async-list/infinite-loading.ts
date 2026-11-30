import { createElement, Loader } from 'lucide'

import { createAsyncList } from '@ark-ui/web/async-list'

import button from 'styles/button.module.css'
import styles from 'styles/async-list.module.css'

const LIMIT = 4

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

const div = (className: string, text: string) => {
  const node = document.createElement('div')
  node.className = className
  node.textContent = text
  return node
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Root}">
      <div class="${styles.Header}">
        <span class="${styles.Status}"></span>
        <button class="${button.Root}" hidden></button>
      </div>
      <div class="${styles.Error}" hidden></div>
      <div class="${styles.ItemGroup}"></div>
    </div>`

  const status = root.querySelector<HTMLElement>(`.${styles.Status}`)!
  const loadMore = root.querySelector('button')!
  const error = root.querySelector<HTMLElement>(`.${styles.Error}`)!
  const group = root.querySelector<HTMLElement>(`.${styles.ItemGroup}`)!

  const list = createAsyncList<Post>({
    autoReload: true,
    async load({ cursor }) {
      const page = Number(cursor) || 1
      const start = (page - 1) * LIMIT

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${LIMIT}`)

      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }

      const posts: Post[] = await response.json()
      const hasNextPage = posts.length === LIMIT

      return {
        items: posts,
        cursor: hasNextPage ? String(page + 1) : undefined,
      }
    },
  })

  const render = () => {
    status.textContent = `Loaded ${list.items.length} posts${list.cursor ? ' (more available)' : ''}`
    loadMore.hidden = !list.cursor
    loadMore.disabled = list.isLoading
    loadMore.innerHTML = list.isLoading
      ? `${createElement(Loader, { class: styles.Spinner, 'aria-hidden': 'true' }).outerHTML} Loading`
      : 'Load More'
    error.hidden = !list.error
    error.textContent = list.error ? `Error: ${list.error.message}` : ''
    group.replaceChildren(
      ...list.items.map((post, index) => {
        const item = div(styles.Item, '')
        const content = div(styles.ItemContent, '')
        content.append(div(styles.ItemTitle, `${index + 1}. ${post.title}`), div(styles.ItemDescription, post.body))
        item.append(content)
        return item
      }),
    )
  }

  loadMore.addEventListener('click', () => list.loadMore())
  list.subscribe(render)
  render()
}
