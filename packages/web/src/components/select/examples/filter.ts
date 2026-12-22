import { createElement, ChevronsUpDown, Search } from 'lucide'

import { createListCollection } from '@ark-ui/web/select'
import { createFilter } from '@ark-ui/web/locale'

import styles from 'styles/select.module.css'

const { contains } = createFilter({ sensitivity: 'base' })

const timezones = [
  { label: 'Honolulu (GMT−10)', value: 'Pacific/Honolulu' },
  { label: 'Los Angeles (GMT−8)', value: 'America/Los_Angeles' },
  { label: 'Chicago (GMT−6)', value: 'America/Chicago' },
  { label: 'New York (GMT−5)', value: 'America/New_York' },
  { label: 'São Paulo (GMT−3)', value: 'America/Sao_Paulo' },
  { label: 'London (GMT+0)', value: 'Europe/London' },
  { label: 'Lagos (GMT+1)', value: 'Africa/Lagos' },
  { label: 'Berlin (GMT+1)', value: 'Europe/Berlin' },
  { label: 'Nairobi (GMT+3)', value: 'Africa/Nairobi' },
  { label: 'Dubai (GMT+4)', value: 'Asia/Dubai' },
  { label: 'Kolkata (GMT+5:30)', value: 'Asia/Kolkata' },
  { label: 'Singapore (GMT+8)', value: 'Asia/Singapore' },
  { label: 'Tokyo (GMT+9)', value: 'Asia/Tokyo' },
  { label: 'Sydney (GMT+10)', value: 'Australia/Sydney' },
]

const icon = (node: typeof Search) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-select class="${styles.Root}" default-value="Europe/London" popup-type="dialog">
      <ark-select-label class="${styles.Label}">Timezone</ark-select-label>
      <ark-select-control class="${styles.Control}">
        <ark-select-trigger>
          <button class="${styles.Trigger}">
            <ark-select-value-text class="${styles.ValueText}" placeholder="Select a timezone"></ark-select-value-text>
            <ark-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-select-indicator>
          </button>
        </ark-select-trigger>
      </ark-select-control>
      <ark-select-positioner class="${styles.Positioner}">
        <ark-select-content class="${styles.Content}">
          <div class="${styles.Filter}">
            ${icon(Search)}
            <ark-select-input><input class="${styles.FilterInput}" placeholder="Search cities" /></ark-select-input>
          </div>
          <ark-select-list class="${styles.List}"><template>
            <ark-select-item class="${styles.Item}">
              <ark-select-item-text class="${styles.ItemText}"></ark-select-item-text>
              <ark-select-item-indicator class="${styles.ItemIndicator}">✓</ark-select-item-indicator>
            </ark-select-item></template></ark-select-list>
          <ark-select-empty class="${styles.Empty}"></ark-select-empty>
        </ark-select-content>
      </ark-select-positioner>
    </ark-select>`
  const el = root.querySelector('ark-select')!
  const input = root.querySelector('input')!
  const empty = root.querySelector('ark-select-empty')!
  const search = (query: string) => {
    input.value = query
    empty.textContent = `No cities match “${query}”`
    el.collection = createListCollection({ items: timezones.filter((it) => contains(it.label, query)) })
  }
  search('')
  input.addEventListener('input', () => search(input.value))
  el.addEventListener('openchange', (event) => {
    if (!event.detail.open) search('')
  })
}
