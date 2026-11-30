import { createElement, Loader } from 'lucide'

import { createAsyncList } from '@ark-ui/web/async-list'

import button from 'styles/button.module.css'
import styles from 'styles/async-list.module.css'

interface Quote {
  id: number
  quote: string
  author: string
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
        <button class="${button.Root}"></button>
      </div>
      <div class="${styles.Error}" hidden></div>
      <div class="${styles.ItemGroup}"></div>
    </div>`

  const reload = root.querySelector('button')!
  const error = root.querySelector<HTMLElement>(`.${styles.Error}`)!
  const group = root.querySelector<HTMLElement>(`.${styles.ItemGroup}`)!

  const list = createAsyncList<Quote>({
    autoReload: true,
    async load() {
      const response = await fetch(`https://dummyjson.com/quotes?limit=4&skip=${Math.floor(Math.random() * 50)}`)

      if (!response.ok) {
        throw new Error('Failed to fetch quotes')
      }

      const data = await response.json()
      return { items: data.quotes }
    },
  })

  const render = () => {
    reload.disabled = list.isLoading
    reload.innerHTML = list.isLoading
      ? `${createElement(Loader, { class: styles.Spinner, 'aria-hidden': 'true' }).outerHTML} Loading`
      : 'Reload Quotes'
    error.hidden = !list.error
    error.textContent = list.error ? `Error: ${list.error.message}` : ''
    group.replaceChildren(
      ...list.items.map((quote) => {
        const item = div(styles.Item, '')
        const content = div(styles.ItemContent, '')
        content.append(div(styles.ItemDescription, `"${quote.quote}"`), div(styles.ItemMeta, `— ${quote.author}`))
        item.append(content)
        return item
      }),
    )
  }

  reload.addEventListener('click', () => list.reload())
  list.subscribe(render)
  render()
}
