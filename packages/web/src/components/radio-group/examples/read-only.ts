import '@ark-ui/web/radio-group'

import styles from 'styles/radio-group.module.css'

const cycles = ['Monthly', 'Yearly']

const item = (cycle: string) => /* html */ `
  <ark-radio-group-item value="${cycle.toLowerCase()}">
    <label class="${styles.Item}">
      <ark-radio-group-item-control class="${styles.ItemControl}"></ark-radio-group-item-control>
      <ark-radio-group-item-text class="${styles.ItemText}">${cycle}</ark-radio-group-item-text>
      <ark-radio-group-item-hidden-input></ark-radio-group-item-hidden-input>
    </label>
  </ark-radio-group-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-radio-group class="${styles.Root}" default-value="yearly" readonly>
    <ark-radio-group-label class="${styles.Label}">Billing cycle (set by your admin)</ark-radio-group-label>
    ${cycles.map(item).join('')}
  </ark-radio-group>`
}
