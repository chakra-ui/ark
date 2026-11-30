import { createElement, ArrowDown, ArrowUp, ArrowUpDown, Loader } from 'lucide'

import { createAsyncList } from '@ark-ui/web/async-list'

import button from 'styles/button.module.css'
import styles from 'styles/async-list.module.css'

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

const icon = (node: typeof Loader, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className ? { class: className } : {}) }).outerHTML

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
        <button class="${button.Root}">Sort by title <span></span></button>
        <span class="${styles.Loading}" hidden>${icon(Loader, styles.Spinner)} Loading</span>
      </div>
      <div class="${styles.Error}" hidden></div>
      <div class="${styles.ItemGroup}"></div>
    </div>`

  const sort = root.querySelector('button')!
  const loading = root.querySelector<HTMLElement>(`.${styles.Loading}`)!
  const error = root.querySelector<HTMLElement>(`.${styles.Error}`)!
  const group = root.querySelector<HTMLElement>(`.${styles.ItemGroup}`)!

  const list = createAsyncList<Product>({
    autoReload: true,
    async load({ sorting }) {
      const url = new URL('https://fakestoreapi.com/products')
      url.searchParams.set('limit', '5')
      if (sorting) {
        const { direction } = sorting
        url.searchParams.set('sort', direction === 'ascending' ? 'asc' : 'desc')
      }
      const response = await fetch(url)
      const items = await response.json()
      return { items }
    },
  })

  const sortIcon = (column: keyof Product) => {
    const desc = list.sorting
    if (desc?.column !== column) return icon(ArrowUpDown)
    return desc.direction === 'ascending' ? icon(ArrowUp) : icon(ArrowDown)
  }

  const render = () => {
    sort.querySelector('span')!.innerHTML = sortIcon('title')
    loading.hidden = !list.isLoading
    error.hidden = !list.error
    error.textContent = list.error ? `Error: ${list.error.message}` : ''
    group.replaceChildren(
      ...list.items.map((product) => {
        const item = div(styles.Item, '')
        item.dataset.variant = 'outline'
        const media = div(styles.ItemMedia, '')
        const image = document.createElement('img')
        image.src = product.image
        image.alt = product.title
        media.append(image)
        const content = div(styles.ItemContent, '')
        content.append(
          div(styles.ItemTitle, product.title),
          div(styles.ItemDescription, `$${product.price}`),
          div(styles.ItemMeta, `${product.category} • ${product.rating.rate} (${product.rating.count} reviews)`),
        )
        item.append(media, content)
        return item
      }),
    )
  }

  sort.addEventListener('click', () => {
    const column: keyof Product = 'title'
    const currentSort = list.sorting
    let direction: 'ascending' | 'descending' = 'ascending'
    if (currentSort?.column === column && currentSort.direction === 'ascending') {
      direction = 'descending'
    }
    list.setSorting({ column, direction })
  })

  list.subscribe(render)
  render()
}
