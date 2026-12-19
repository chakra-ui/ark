import '@ark-ui/web/autocomplete'
import { createFilter } from '@ark-ui/web/locale'

import styles from 'styles/autocomplete.module.css'

const LIMIT = 5

const { contains } = createFilter({ sensitivity: 'base' })

const cities = [
  'Austin',
  'Boston',
  'Charlotte',
  'Chicago',
  'Columbus',
  'Dallas',
  'Denver',
  'Fort Worth',
  'Houston',
  'Indianapolis',
  'Jacksonville',
  'Los Angeles',
  'New York',
  'Philadelphia',
  'Phoenix',
  'San Antonio',
  'San Diego',
  'San Francisco',
  'San Jose',
  'Seattle',
]

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}" limit="${LIMIT}">
    <ark-autocomplete-label class="${styles.Label}">City</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. San" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-empty class="${styles.Empty}">No cities found</ark-autocomplete-empty>
        <ark-autocomplete-list class="${styles.List}">${cities.map(item).join('')}</ark-autocomplete-list>
        <ark-autocomplete-status class="${styles.Status}"></ark-autocomplete-status>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`

  const autocomplete = root.querySelector('ark-autocomplete')!
  const status = root.querySelector('ark-autocomplete-status')!

  const update = (value: string) => {
    const matches = cities.filter((city) => contains(city, value.trim())).length
    const hidden = matches - Math.min(matches, LIMIT)
    status.textContent =
      hidden > 0 ? `${hidden} more ${hidden === 1 ? 'city' : 'cities'}. Keep typing to narrow it down.` : ''
  }

  autocomplete.addEventListener('valuechange', (event) => update(event.detail.value))
  update('')
}
