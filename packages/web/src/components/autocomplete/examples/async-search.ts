import { createElement, LoaderCircle } from 'lucide'

import { createListCollection } from '@ark-ui/web/autocomplete'
import { createAsyncList } from '@ark-ui/web/async-list'

import styles from 'styles/autocomplete.module.css'

interface Package {
  name: string
  description: string
}

const packages: Package[] = [
  { name: 'react', description: 'Library for building user interfaces' },
  { name: 'react-dom', description: 'React package for working with the DOM' },
  { name: 'react-router', description: 'Declarative routing for React' },
  { name: 'redux', description: 'Predictable state container' },
  { name: 'solid-js', description: 'Fine-grained reactive UI library' },
  { name: 'svelte', description: 'Cybernetically enhanced web apps' },
  { name: 'vite', description: 'Next generation frontend tooling' },
  { name: 'vitest', description: 'Vite-native testing framework' },
  { name: 'vue', description: 'Progressive JavaScript framework' },
  { name: 'vue-router', description: 'Official router for Vue' },
  { name: 'zod', description: 'TypeScript-first schema validation' },
]

const item = ({ name, description }: Package) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${name}">
    <ark-autocomplete-item-text class="${styles.ItemText}">
      <span class="${styles.ItemTitle}">${name}</span>
      <span class="${styles.ItemSubtitle}">${description}</span>
    </ark-autocomplete-item-text>
  </ark-autocomplete-item>`

function statusOf(isLoading: boolean, error: Error | undefined, count: number, filter: string) {
  if (isLoading) return 'Searching...'
  if (error) return error.message
  if (count > 0) return ''
  return filter ? 'No packages found' : 'Start typing to search packages'
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}" filter="none">
    <ark-autocomplete-label class="${styles.Label}">Package</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. react" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-status>
          <div class="${styles.Status}">
            <span data-spinner hidden>${createElement(LoaderCircle, { class: styles.Spinner, 'aria-hidden': 'true' }).outerHTML}</span>
            <span data-message></span>
          </div>
        </ark-autocomplete-status>
        <ark-autocomplete-list class="${styles.List}" manual></ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`

  const autocomplete = root.querySelector('ark-autocomplete')!
  const status = root.querySelector<HTMLElement>(`.${styles.Status}`)!
  const spinner = status.querySelector<HTMLElement>('[data-spinner]')!
  const message = status.querySelector<HTMLElement>('[data-message]')!

  const list = createAsyncList<Package>({
    async load({ filter, signal }) {
      if (!filter) return { items: [] }
      await new Promise((resolve) => setTimeout(resolve, 400))
      if (signal?.aborted) return { items: [] }
      const query = filter.toLowerCase()
      return { items: packages.filter((pkg) => pkg.name.includes(query)) }
    },
  })

  const listEl = root.querySelector('ark-autocomplete-list')!

  const update = () => {
    autocomplete.collection = createListCollection({
      items: list.items,
      itemToString: (pkg) => pkg.name,
      itemToValue: (pkg) => pkg.name,
    })
    listEl.innerHTML = list.items.map(item).join('')
    autocomplete.toggleAttribute('loading', list.isLoading)
    const text = statusOf(list.isLoading, list.error, list.items.length, list.filter)
    spinner.hidden = !list.isLoading
    message.textContent = text
    status.hidden = !text
  }

  autocomplete.addEventListener('valuechange', (event) => {
    if (event.detail.reason === 'input-change') list.setFilter(event.detail.value)
  })
  list.subscribe(update)
  update()
}
