import { createElement, ChevronsUpDown, X } from 'lucide'

import '@ark-ui/web/select'

import styles from 'styles/select.module.css'

const frameworks = ['React', 'Solid', 'Vue', 'Svelte']

const icon = (node: typeof X) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const item = (value: string) => /* html */ `
  <ark-select-item class="${styles.Item}" value="${value}">
    <ark-select-item-text class="${styles.ItemText}">${value}</ark-select-item-text>
    <ark-select-item-indicator class="${styles.ItemIndicator}">✓</ark-select-item-indicator>
  </ark-select-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-select class="${styles.Root}" value="React">
    <ark-select-label class="${styles.Label}">Framework</ark-select-label>
    <ark-select-control class="${styles.Control}">
      <ark-select-trigger>
        <button class="${styles.Trigger}"><ark-select-value-text class="${styles.ValueText}" placeholder="Select a Framework"></ark-select-value-text></button>
      </ark-select-trigger>
      <div class="${styles.Indicators}">
        <ark-select-clear-trigger><button class="${styles.ClearTrigger}">${icon(X)}</button></ark-select-clear-trigger>
        <ark-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-select-indicator>
      </div>
    </ark-select-control>
    <ark-select-positioner class="${styles.Positioner}">
      <ark-select-content class="${styles.Content}">
        <ark-select-list class="${styles.List}">
          <ark-select-item-group class="${styles.ItemGroup}" name="frameworks">
            <ark-select-item-group-label class="${styles.ItemGroupLabel}">Frameworks</ark-select-item-group-label>
            ${frameworks.map(item).join('')}
          </ark-select-item-group>
        </ark-select-list>
      </ark-select-content>
    </ark-select-positioner>
  </ark-select>`

  const select = root.querySelector('ark-select')!
  select.addEventListener('valuechange', (event) => {
    select.setAttribute('value', event.detail.value.join(','))
  })
}
