import '@ark-ui/web/radio-group'

import styles from 'styles/radio-group.module.css'

const sizes = [
  { value: 'small', name: 'Small', specs: '2 vCPU · 4 GB RAM', price: '$12/mo' },
  { value: 'medium', name: 'Medium', specs: '4 vCPU · 8 GB RAM', price: '$24/mo' },
  { value: 'large', name: 'Large', specs: '8 vCPU · 16 GB RAM', price: '$48/mo' },
]

const card = (size: (typeof sizes)[number]) => /* html */ `
  <ark-radio-group-item value="${size.value}">
    <label class="${styles.Card}">
      <span class="${styles.CardBody}">
        <ark-radio-group-item-text class="${styles.CardTitle}">${size.name}</ark-radio-group-item-text>
        <span class="${styles.CardSpecs}">${size.specs}</span>
      </span>
      <span class="${styles.CardPrice}">${size.price}</span>
      <ark-radio-group-item-control class="${styles.ItemControl}"></ark-radio-group-item-control>
      <ark-radio-group-item-hidden-input></ark-radio-group-item-hidden-input>
    </label>
  </ark-radio-group-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-radio-group class="${styles.Root}" default-value="medium" name="server-size">
    <ark-radio-group-label class="${styles.Label}">Server size</ark-radio-group-label>
    <div class="${styles.Cards}">
      ${sizes.map(card).join('')}
    </div>
  </ark-radio-group>`
}
