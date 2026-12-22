import { createElement, Check, Minus } from 'lucide'

import '@ark-ui/web/listbox'

import styles from 'styles/listbox.module.css'

interface Item {
  value: string
  label: string
}

const columns: Item[] = [
  { label: 'Name', value: 'name' },
  { label: 'Email', value: 'email' },
  { label: 'Role', value: 'role' },
  { label: 'Team', value: 'team' },
  { label: 'Last active', value: 'last-active' },
  { label: 'Joined', value: 'joined' },
]

const icon = (node: typeof Check, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className && { class: className }) }).outerHTML

const item = ({ value, label }: Item) => /* html */ `
  <ark-listbox-item class="${styles.Item}" value="${value}">
    <ark-listbox-item-text class="${styles.ItemText}">${label}</ark-listbox-item-text>
    <ark-listbox-item-indicator class="${styles.ItemIndicator}">${icon(Check)}</ark-listbox-item-indicator>
  </ark-listbox-item>`

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.style.cssText = 'width: 100%; max-width: 16rem'
  host.innerHTML = /* html */ `
    <ark-listbox class="${styles.Root}" selection-mode="multiple" default-value="name,email,role">
      <ark-listbox-label class="${styles.Label}">Visible columns</ark-listbox-label>
      <ark-listbox-content class="${styles.Content}">
        <ark-listbox-list class="${styles.List}">
          <ark-listbox-select-all class="${styles.SelectAll}">
            <span class="${styles.SelectAllCheck}">${icon(Check, styles.CheckMark)}${icon(Minus, styles.MixedMark)}</span>
            All columns
            <span class="${styles.SelectAllCount}" data-count></span>
          </ark-listbox-select-all>
          ${columns.map(item).join('')}
        </ark-listbox-list>
      </ark-listbox-content>
    </ark-listbox>`
  const el = host.querySelector('ark-listbox')!
  const count = host.querySelector('[data-count]')!
  const sync = (value: string[]) => {
    count.textContent = `${value.length} of ${columns.length}`
  }
  sync(['name', 'email', 'role'])
  el.addEventListener('valuechange', (event) => sync(event.detail.value))
  root.replaceChildren(host)
}
