import { createElement, Check, LoaderCircle, X } from 'lucide'

import { createListCollection } from '@ark-ui/web/combobox'
import { createAsyncList } from '@ark-ui/web/async-list'

import styles from 'styles/combobox.module.css'

interface User {
  id: string
  name: string
  email: string
}

const users: User[] = [
  { id: 'ada', name: 'Ada Lovelace', email: 'ada@example.com' },
  { id: 'alan', name: 'Alan Turing', email: 'alan@example.com' },
  { id: 'barbara', name: 'Barbara Liskov', email: 'barbara@example.com' },
  { id: 'dennis', name: 'Dennis Ritchie', email: 'dennis@example.com' },
  { id: 'donald', name: 'Donald Knuth', email: 'donald@example.com' },
  { id: 'edsger', name: 'Edsger Dijkstra', email: 'edsger@example.com' },
  { id: 'grace', name: 'Grace Hopper', email: 'grace@example.com' },
  { id: 'katherine', name: 'Katherine Johnson', email: 'katherine@example.com' },
  { id: 'linus', name: 'Linus Torvalds', email: 'linus@example.com' },
  { id: 'margaret', name: 'Margaret Hamilton', email: 'margaret@example.com' },
]

const item = ({ id, name, email }: User) => /* html */ `
  <ark-combobox-item class="${styles.Item}" value="${id}">
    <ark-combobox-item-text class="${styles.ItemText}">
      <span class="${styles.ItemTitle}">${name}</span>
      <span class="${styles.ItemSubtitle}">${email}</span>
    </ark-combobox-item-text>
    <ark-combobox-item-indicator class="${styles.ItemIndicator}">${createElement(Check, { 'aria-hidden': 'true' }).outerHTML}</ark-combobox-item-indicator>
  </ark-combobox-item>`

const chip = ({ id, name }: User) => /* html */ `
  <ark-combobox-chip class="${styles.Chip}" value="${id}">
    ${name}
    <ark-combobox-chip-remove-trigger><button class="${styles.ChipRemoveTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-combobox-chip-remove-trigger>
  </ark-combobox-chip>`

function statusOf(isLoading: boolean, count: number, filter: string) {
  if (isLoading) return 'Searching...'
  if (count > 0) return ''
  return filter ? 'No people found' : 'Type a name to search'
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-combobox class="${styles.Root}" multiple filter="none">
    <ark-combobox-label class="${styles.Label}">Reviewers</ark-combobox-label>
    <ark-combobox-control class="${styles.ChipControl}">
      <ark-combobox-chip-group class="${styles.ChipGroup}"></ark-combobox-chip-group>
      <ark-combobox-input><input class="${styles.ChipInput}" placeholder="Search people" /></ark-combobox-input>
    </ark-combobox-control>
    <ark-combobox-positioner class="${styles.Positioner}">
      <ark-combobox-content class="${styles.Content}">
        <div class="${styles.Status}" role="status">
          <span data-spinner hidden>${createElement(LoaderCircle, { class: styles.Spinner, 'aria-hidden': 'true' }).outerHTML}</span>
          <span data-message></span>
        </div>
        <ark-combobox-list class="${styles.List}" manual></ark-combobox-list>
      </ark-combobox-content>
    </ark-combobox-positioner>
  </ark-combobox>`

  const combobox = root.querySelector('ark-combobox')!
  const group = root.querySelector('ark-combobox-chip-group')!
  const listEl = root.querySelector('ark-combobox-list')!
  const status = root.querySelector<HTMLElement>('[role="status"]')!
  const spinner = status.querySelector<HTMLElement>('[data-spinner]')!
  const message = status.querySelector<HTMLElement>('[data-message]')!

  const list = createAsyncList<User>({
    async load({ filter, signal }) {
      if (!filter) return { items: [] }
      await new Promise((resolve) => setTimeout(resolve, 400))
      if (signal?.aborted) return { items: [] }
      const query = filter.toLowerCase()
      return { items: users.filter((user) => user.name.toLowerCase().includes(query)) }
    },
  })

  const update = () => {
    combobox.collection = createListCollection({
      items: list.items,
      itemToString: (user) => user.name,
      itemToValue: (user) => user.id,
    })
    listEl.innerHTML = list.items.map(item).join('')
    combobox.toggleAttribute('loading', list.isLoading)
    const text = statusOf(list.isLoading, list.items.length, list.filter)
    spinner.hidden = !list.isLoading
    message.textContent = text
    status.hidden = !text
  }

  combobox.addEventListener('inputvaluechange', (event) => {
    if (event.detail.reason === 'input-change') list.setFilter(event.detail.inputValue)
  })
  combobox.addEventListener('valuechange', (event) => {
    group.innerHTML = users
      .filter((user) => event.detail.value.includes(user.id))
      .map(chip)
      .join('')
  })
  list.subscribe(update)
  update()
}
