import { createElement, Check, ChevronsUpDown, Minus } from 'lucide'

import '@ark-ui/web/select'

import styles from 'styles/select.module.css'

interface Item {
  value: string
  label: string
}

const regions: Item[] = [
  { label: 'US East (Virginia)', value: 'us-east-1' },
  { label: 'US West (Oregon)', value: 'us-west-2' },
  { label: 'Europe (Frankfurt)', value: 'eu-central-1' },
  { label: 'Europe (Ireland)', value: 'eu-west-1' },
  { label: 'Asia Pacific (Tokyo)', value: 'ap-northeast-1' },
  { label: 'South America (São Paulo)', value: 'sa-east-1' },
]

const icon = (node: typeof Check, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className && { class: className }) }).outerHTML

const item = ({ value, label }: Item) => /* html */ `
  <ark-select-item class="${styles.Item}" value="${value}">
    <ark-select-item-text class="${styles.ItemText}">${label}</ark-select-item-text>
    <ark-select-item-indicator class="${styles.ItemIndicator}">✓</ark-select-item-indicator>
  </ark-select-item>`

export function mount(container: HTMLElement) {
  container.innerHTML = /* html */ `
    <ark-select class="${styles.Root}" multiple default-value="us-east-1">
      <ark-select-label class="${styles.Label}">Deploy to</ark-select-label>
      <ark-select-control class="${styles.Control}">
        <ark-select-trigger>
          <button class="${styles.Trigger}">
            <span class="${styles.ValueText}" data-summary></span>
            <ark-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-select-indicator>
          </button>
        </ark-select-trigger>
      </ark-select-control>
      <ark-select-positioner class="${styles.Positioner}">
        <ark-select-content class="${styles.Content}">
          <ark-select-list class="${styles.List}">
            <ark-select-select-all class="${styles.SelectAll}">
              <span class="${styles.SelectAllCheck}">${icon(Check, styles.CheckMark)}${icon(Minus, styles.MixedMark)}</span>
              All regions
              <span class="${styles.SelectAllCount}" data-count></span>
            </ark-select-select-all>
            ${regions.map(item).join('')}
          </ark-select-list>
        </ark-select-content>
      </ark-select-positioner>
    </ark-select>`
  const el = container.querySelector('ark-select')!
  const summary = container.querySelector('[data-summary]')!
  const count = container.querySelector('[data-count]')!
  const sync = (value: string[]) => {
    summary.textContent =
      value.length === regions.length ? 'All regions' : `${value.length} region${value.length === 1 ? '' : 's'}`
    count.textContent = `${value.length} of ${regions.length}`
  }
  sync(['us-east-1'])
  el.addEventListener('valuechange', (event) => sync(event.detail.value))
}
