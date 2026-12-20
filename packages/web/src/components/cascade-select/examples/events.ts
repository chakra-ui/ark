import { createElement, Check, ChevronRight, ChevronsUpDown, X } from 'lucide'

import '@ark-ui/web/cascade-select'

import styles from 'styles/cascade-select.module.css'

const locations = [
  {
    value: 'americas',
    label: 'Americas',
    children: [
      {
        value: 'us',
        label: 'United States',
        children: [
          { value: 'new-york', label: 'New York' },
          { value: 'california', label: 'California' },
        ],
      },
      {
        value: 'canada',
        label: 'Canada',
        children: [
          { value: 'ontario', label: 'Ontario' },
          { value: 'quebec', label: 'Quebec' },
        ],
      },
    ],
  },
  {
    value: 'europe',
    label: 'Europe',
    children: [
      {
        value: 'france',
        label: 'France',
        children: [
          { value: 'paris', label: 'Paris' },
          { value: 'lyon', label: 'Lyon' },
        ],
      },
      {
        value: 'germany',
        label: 'Germany',
        children: [
          { value: 'berlin', label: 'Berlin' },
          { value: 'munich', label: 'Munich' },
        ],
      },
    ],
  },
]

const icon = (node: typeof Check, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className && { class: className }) }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-cascade-select class="${styles.Root}">
      <script type="application/json">${JSON.stringify(locations)}</script>
      <ark-cascade-select-label class="${styles.Label}">Location</ark-cascade-select-label>
      <ark-cascade-select-control class="${styles.Control}">
        <ark-cascade-select-trigger>
          <button class="${styles.Trigger}">
            <ark-cascade-select-value-text class="${styles.ValueText}" placeholder="Select a location"></ark-cascade-select-value-text>
            <ark-cascade-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-cascade-select-indicator>
          </button>
        </ark-cascade-select-trigger>
        <ark-cascade-select-clear-trigger>
          <button class="${styles.ClearTrigger}" aria-label="Clear">${icon(X)}</button>
        </ark-cascade-select-clear-trigger>
      </ark-cascade-select-control>
      <ark-cascade-select-positioner>
        <ark-cascade-select-content class="${styles.Content}">
          <ark-cascade-select-list class="${styles.List}">
            <template>
              <ark-cascade-select-item class="${styles.Item}">
                <ark-cascade-select-item-text class="${styles.ItemText}"></ark-cascade-select-item-text>
                <ark-cascade-select-item-indicator class="${styles.ItemIndicator}">${icon(Check)}</ark-cascade-select-item-indicator>
              </ark-cascade-select-item>
            </template>
            <template data-branch>
              <ark-cascade-select-item class="${styles.Item}">
                <ark-cascade-select-item-text class="${styles.ItemText}"></ark-cascade-select-item-text>
                ${icon(ChevronRight, styles.BranchIndicator)}
              </ark-cascade-select-item>
            </template>
          </ark-cascade-select-list>
        </ark-cascade-select-content>
      </ark-cascade-select-positioner>
    </ark-cascade-select>
    <pre></pre>`

  const cascadeSelect = root.querySelector('ark-cascade-select')!
  const log = root.querySelector('pre')!
  const write = (line: string) => (log.textContent = `${line}\n${log.textContent}`)

  cascadeSelect.addEventListener('openchange', (event) => write(`openchange: ${event.detail.open}`))
  cascadeSelect.addEventListener('highlightchange', (event) =>
    write(`highlightchange: ${event.detail.highlightedValue.join(' / ')}`),
  )
  cascadeSelect.addEventListener('valuechange', (event) => write(`valuechange: ${JSON.stringify(event.detail.value)}`))
}
