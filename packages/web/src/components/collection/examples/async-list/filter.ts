import { createElement, Loader } from 'lucide'

import { createAsyncList } from '@ark-ui/web/async-list'

import field from 'styles/field.module.css'
import styles from 'styles/async-list.module.css'

const LIMIT = 4

interface User {
  id: number
  name: string
  email: string
  department: string
  role: string
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const mockUsers: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', department: 'Engineering', role: 'Senior Developer' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', department: 'Marketing', role: 'Marketing Manager' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', department: 'Engineering', role: 'Frontend Developer' },
  { id: 4, name: 'David Wilson', email: 'david@example.com', department: 'Sales', role: 'Sales Representative' },
  { id: 5, name: 'Eva Brown', email: 'eva@example.com', department: 'Engineering', role: 'DevOps Engineer' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', department: 'Support', role: 'Customer Success' },
  { id: 7, name: 'Grace Lee', email: 'grace@example.com', department: 'Marketing', role: 'Content Creator' },
  { id: 8, name: 'Henry Taylor', email: 'henry@example.com', department: 'Engineering', role: 'Backend Developer' },
  { id: 9, name: 'Ivy Anderson', email: 'ivy@example.com', department: 'Sales', role: 'Account Manager' },
  { id: 10, name: 'Jack Thompson', email: 'jack@example.com', department: 'Support', role: 'Technical Support' },
  { id: 11, name: 'Kate Martinez', email: 'kate@example.com', department: 'Marketing', role: 'Brand Manager' },
  { id: 12, name: 'Liam Garcia', email: 'liam@example.com', department: 'Engineering', role: 'Full Stack Developer' },
  { id: 13, name: 'Mia Rodriguez', email: 'mia@example.com', department: 'Sales', role: 'Sales Director' },
  { id: 14, name: 'Noah Lopez', email: 'noah@example.com', department: 'Support', role: 'Support Manager' },
  { id: 15, name: 'Olivia White', email: 'olivia@example.com', department: 'Engineering', role: 'UI Designer' },
  { id: 16, name: 'Paul Harris', email: 'paul@example.com', department: 'Marketing', role: 'Digital Marketer' },
  { id: 17, name: 'Quinn Clark', email: 'quinn@example.com', department: 'Engineering', role: 'Mobile Developer' },
  { id: 18, name: 'Ruby Lewis', email: 'ruby@example.com', department: 'Sales', role: 'Business Development' },
  { id: 19, name: 'Sam Young', email: 'sam@example.com', department: 'Support', role: 'Documentation Specialist' },
  { id: 20, name: 'Tina Walker', email: 'tina@example.com', department: 'Marketing', role: 'Social Media Manager' },
]

const userItem = (user: User) => /* html */ `
  <div class="${styles.Item}">
    <div class="${styles.ItemContent}">
      <div class="${styles.ItemTitle}">${user.name}</div>
      <div class="${styles.ItemDescription}">${user.email}</div>
      <div class="${styles.ItemMeta}">${user.department} • ${user.role}</div>
    </div>
  </div>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Root}">
      <div class="${styles.Header}">
        <input class="${field.Input}" type="text" placeholder="Search users..." />
        <span class="${styles.Loading}" hidden>${createElement(Loader, { class: styles.Spinner, 'aria-hidden': 'true' }).outerHTML} Searching</span>
      </div>
      <div class="${styles.Error}" hidden></div>
      <div class="${styles.ItemGroup}"></div>
      <div class="${styles.Empty}" hidden>No results found</div>
    </div>`

  const input = root.querySelector('input')!
  const loading = root.querySelector<HTMLElement>(`.${styles.Loading}`)!
  const error = root.querySelector<HTMLElement>(`.${styles.Error}`)!
  const group = root.querySelector<HTMLElement>(`.${styles.ItemGroup}`)!
  const empty = root.querySelector<HTMLElement>(`.${styles.Empty}`)!

  const list = createAsyncList<User>({
    initialItems: mockUsers.slice(0, LIMIT),
    async load({ filter }) {
      await delay(500)

      if (!filter) {
        return { items: mockUsers.slice(0, LIMIT) }
      }

      const filtered = mockUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(filter.toLowerCase()) ||
          user.email.toLowerCase().includes(filter.toLowerCase()),
      )

      return { items: filtered.slice(0, LIMIT) }
    },
  })

  const render = () => {
    loading.hidden = !list.isLoading
    error.hidden = !list.error
    error.textContent = list.error ? `Error: ${list.error.message}` : ''
    group.innerHTML = list.items.map(userItem).join('')
    empty.hidden = list.items.length > 0 || list.isLoading
  }

  input.addEventListener('input', () => list.setFilter(input.value))
  list.subscribe(render)
  render()
}
