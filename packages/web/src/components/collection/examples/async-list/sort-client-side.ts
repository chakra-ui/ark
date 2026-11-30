import { createElement, ArrowDown, ArrowUp, ArrowUpDown, Loader } from 'lucide'

import { createAsyncList } from '@ark-ui/web/async-list'
import { createCollator } from '@ark-ui/web/locale'

import styles from 'styles/async-list.module.css'

interface User {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
}

const columns: { key: keyof User; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
]

const icon = (node: typeof Loader, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className ? { class: className } : {}) }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Root}">
      <div class="${styles.Loading}" hidden>${icon(Loader, styles.Spinner)} Loading</div>
      <div class="${styles.Error}" hidden></div>
      <div class="${styles.Status}"></div>
      <table class="${styles.Table}">
        <thead>
          <tr>${columns.map(({ key, label }) => `<th data-column="${key}">${label} <span></span></th>`).join('')}</tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>`

  const loading = root.querySelector<HTMLElement>(`.${styles.Loading}`)!
  const error = root.querySelector<HTMLElement>(`.${styles.Error}`)!
  const status = root.querySelector<HTMLElement>(`.${styles.Status}`)!
  const body = root.querySelector('tbody')!
  const headers = root.querySelectorAll<HTMLElement>('th[data-column]')

  const collator = createCollator()

  const list = createAsyncList<User>({
    autoReload: true,
    load: async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=5')
      const data = await response.json()
      return { items: data }
    },
    sort({ items, sorting }) {
      return {
        items: items.sort((a, b) => {
          const { column, direction } = sorting
          let cmp = collator.compare(String(a[column]), String(b[column]))
          if (direction === 'descending') {
            cmp *= -1
          }
          return cmp
        }),
      }
    },
  })

  const sortIcon = (column: keyof User) => {
    const current = list.sorting
    if (current?.column !== column) return icon(ArrowUpDown)
    return current.direction === 'ascending' ? icon(ArrowUp) : icon(ArrowDown)
  }

  const render = () => {
    const descriptor = list.sorting
    loading.hidden = !list.isLoading
    error.hidden = !list.error
    error.textContent = list.error ? `Error: ${list.error.message}` : ''
    status.textContent = `Sorted by: ${descriptor ? `${String(descriptor.column)} (${descriptor.direction})` : 'none'}`
    for (const header of headers)
      header.querySelector('span')!.innerHTML = sortIcon(header.dataset.column as keyof User)
    body.replaceChildren(
      ...list.items.map((user) => {
        const row = document.createElement('tr')
        for (const value of [user.name, user.username, user.email]) {
          const cell = document.createElement('td')
          cell.textContent = value
          row.append(cell)
        }
        return row
      }),
    )
  }

  for (const header of headers) {
    header.addEventListener('click', () => {
      const column = header.dataset.column as keyof User
      const currentSort = list.sorting
      let direction: 'ascending' | 'descending' = 'ascending'

      if (currentSort?.column === column && currentSort.direction === 'ascending') {
        direction = 'descending'
      }

      list.setSorting({ column, direction })
    })
  }

  list.subscribe(render)
  render()
}
