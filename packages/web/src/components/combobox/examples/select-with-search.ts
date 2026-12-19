import { createElement, Check, ChevronsUpDown, Search } from 'lucide'

import '@ark-ui/web/combobox'

import styles from 'styles/combobox.module.css'

const countries = [
  'Canada',
  'Chile',
  'Denmark',
  'Egypt',
  'France',
  'Ghana',
  'Japan',
  'Kenya',
  'Nigeria',
  'United States',
]

const item = (country: string) => /* html */ `
  <ark-combobox-item class="${styles.Item}" value="${country}">
    <ark-combobox-item-text class="${styles.ItemText}">${country}</ark-combobox-item-text>
    <ark-combobox-item-indicator class="${styles.ItemIndicator}">${createElement(Check, { 'aria-hidden': 'true' }).outerHTML}</ark-combobox-item-indicator>
  </ark-combobox-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-combobox class="${styles.Root}" popup-type="dialog" selection-behavior="clear" auto-highlight>
    <ark-combobox-label class="${styles.Label}">Country</ark-combobox-label>
    <ark-combobox-control class="${styles.Control}">
      <ark-combobox-trigger focusable>
        <button class="${styles.SelectTrigger}">
          <span data-placeholder>Select a country</span>
          ${createElement(ChevronsUpDown, { 'aria-hidden': 'true' }).outerHTML}
        </button>
      </ark-combobox-trigger>
    </ark-combobox-control>
    <ark-combobox-positioner class="${styles.Positioner}">
      <ark-combobox-content class="${styles.Content}">
        <div class="${styles.Search}">
          ${createElement(Search, { 'aria-hidden': 'true' }).outerHTML}
          <ark-combobox-input><input class="${styles.SearchInput}" placeholder="Search countries" /></ark-combobox-input>
        </div>
        <ark-combobox-list class="${styles.List}">${countries.map(item).join('')}</ark-combobox-list>
        <ark-combobox-empty class="${styles.Empty}">No countries found</ark-combobox-empty>
      </ark-combobox-content>
    </ark-combobox-positioner>
  </ark-combobox>`

  const combobox = root.querySelector('ark-combobox')!
  const label = root.querySelector<HTMLSpanElement>('[data-placeholder]')!

  combobox.addEventListener('valuechange', (event) => {
    const [value] = (event as CustomEvent<{ value: string[] }>).detail.value
    label.textContent = value ?? 'Select a country'
    label.toggleAttribute('data-placeholder', !value)
  })
}
