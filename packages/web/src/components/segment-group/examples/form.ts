import '@ark-ui/web/segment-group'

import button from 'styles/button.module.css'
import styles from 'styles/segment-group.module.css'

const plans = {
  monthly: { label: 'Monthly', price: '$12', period: 'per month' },
  yearly: { label: 'Yearly', price: '$115', period: 'per year, save 20%' },
}

type Billing = keyof typeof plans

export function mount(root: HTMLElement) {
  const form = document.createElement('form')
  form.className = styles.Plan
  form.innerHTML = /* html */ `
  <ark-segment-group class="${styles.Root}" value="monthly" name="billing">
    <ark-segment-group-label class="${styles.Label}">Billing period</ark-segment-group-label>
    <ark-segment-group-indicator class="${styles.Indicator}"></ark-segment-group-indicator>
    ${Object.entries(plans)
      .map(
        ([value, plan]) => /* html */ `
    <ark-segment-group-item value="${value}">
      <button type="button" class="${styles.Item}">
        <ark-segment-group-item-text class="${styles.ItemText}">${plan.label}</ark-segment-group-item-text>
      </button>
    </ark-segment-group-item>`,
      )
      .join('')}
    <ark-segment-group-hidden-input></ark-segment-group-hidden-input>
  </ark-segment-group>
  <p class="${styles.Price}"><strong></strong> <span></span></p>
  <button class="${button.Root}" data-variant="solid" type="submit">Upgrade to Pro</button>
  <output hidden></output>`

  const group = form.querySelector('ark-segment-group')!
  const output = form.querySelector('output')!

  const showPrice = (billing: Billing) => {
    form.querySelector(`.${styles.Price} strong`)!.textContent = plans[billing].price
    form.querySelector(`.${styles.Price} span`)!.textContent = plans[billing].period
  }

  group.addEventListener('valuechange', (event) => {
    const billing = event.detail.value as Billing
    group.setAttribute('value', billing)
    showPrice(billing)
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    output.hidden = false
    output.textContent = JSON.stringify(Object.fromEntries(new FormData(form)))
  })

  showPrice('monthly')
  root.replaceChildren(form)
}
