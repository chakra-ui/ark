import { createElement, ChevronDown, Check } from 'lucide'

import '@ark-ui/web/menu'

import styles from 'styles/menu.module.css'

const attr = (name: string, on?: boolean) => (on ? name : '')

interface Column {
  value: string
  label: string
  required?: boolean
}

const columns: Column[] = [
  { value: 'name', label: 'Name', required: true },
  { value: 'status', label: 'Status' },
  { value: 'owner', label: 'Owner' },
  { value: 'updated', label: 'Last updated' },
  { value: 'size', label: 'Size' },
]

const initialVisible = ['name', 'status', 'owner']

const checkboxItem = ({ value, label, required }: Column) => /* html */ `
  <ark-menu-checkbox-item class="${styles.CheckboxItem}" value="${value}" close-on-select="false" ${attr('checked', initialVisible.includes(value))} ${attr('disabled', required)}>
    <ark-menu-item-indicator class="${styles.ItemIndicator}">${createElement(Check, { 'aria-hidden': 'true' }).outerHTML}</ark-menu-item-indicator>
    <ark-menu-item-text class="${styles.ItemText}">${label}</ark-menu-item-text>
  </ark-menu-checkbox-item>`

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = 'stack'
  host.innerHTML = /* html */ `
  <output></output>
  <ark-menu>
    <ark-menu-trigger>
      <button class="${styles.Trigger}">
        Columns
        <ark-menu-indicator class="${styles.Indicator}">${createElement(ChevronDown, { 'aria-hidden': 'true' }).outerHTML}</ark-menu-indicator>
      </button>
    </ark-menu-trigger>
    <ark-menu-positioner class="${styles.Positioner}">
      <ark-menu-content class="${styles.Content}">
        <ark-menu-list class="${styles.List}">${columns.map(checkboxItem).join('')}</ark-menu-list>
      </ark-menu-content>
    </ark-menu-positioner>
  </ark-menu>`

  const output = host.querySelector('output')!
  const items = Array.from(host.querySelectorAll('ark-menu-checkbox-item'))

  const sync = () => {
    const visible = items.filter((item) => item.hasAttribute('checked')).map((item) => item.getAttribute('value'))
    output.textContent = `Columns: ${columns
      .filter((c) => visible.includes(c.value))
      .map((c) => c.label)
      .join(', ')}`
  }

  for (const item of items) item.addEventListener('checkedchange', sync)
  sync()
  root.replaceChildren(host)
}
