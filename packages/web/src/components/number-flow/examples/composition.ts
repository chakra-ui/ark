import '@ark-ui/web/number-flow'

import button from 'styles/button.module.css'
import styles from 'styles/number-flow.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="${styles.Card}">
    <span class="${styles.Label}">Total due</span>
    <ark-number-flow class="${styles.Root} ${styles.Display}" default-value="1299.99">
      <ark-number-flow-segments>
        <template type="fraction"><ark-number-flow-digit class="${styles.Fraction}"></ark-number-flow-digit></template>
        <template kind="digit"><ark-number-flow-digit></ark-number-flow-digit></template>
        <template type="currency"><ark-number-flow-symbol class="${styles.Currency}"></ark-number-flow-symbol></template>
        <template kind="symbol"><ark-number-flow-symbol></ark-number-flow-symbol></template>
      </ark-number-flow-segments>
      <ark-number-flow-value-text></ark-number-flow-value-text>
    </ark-number-flow>
    <button type="button" class="${button.Root}">Update total</button>
  </div>`

  const flow = root.querySelector('ark-number-flow')!
  flow.formatOptions = { style: 'currency', currency: 'USD' }
  root.querySelector('button')!.addEventListener('click', () => {
    flow.value = Math.round(Math.random() * 500_000) / 100
  })
}
