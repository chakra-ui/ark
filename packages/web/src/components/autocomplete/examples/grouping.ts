import '@ark-ui/web/autocomplete'

import styles from 'styles/autocomplete.module.css'

interface Produce {
  label: string
  value: string
  type: string
}

const produce: Produce[] = [
  { label: 'Apple', value: 'apple', type: 'Fruits' },
  { label: 'Banana', value: 'banana', type: 'Fruits' },
  { label: 'Orange', value: 'orange', type: 'Fruits' },
  { label: 'Carrot', value: 'carrot', type: 'Vegetables' },
  { label: 'Lettuce', value: 'lettuce', type: 'Vegetables' },
  { label: 'Spinach', value: 'spinach', type: 'Vegetables' },
  { label: 'Basil', value: 'basil', type: 'Herbs' },
  { label: 'Mint', value: 'mint', type: 'Herbs' },
]

const types = [...new Set(produce.map((item) => item.type))]

const item = ({ label, value }: Produce) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${value}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

const group = (type: string, index: number) => /* html */ `
  <ark-autocomplete-item-group class="${styles.ItemGroup}" name="${type}">
    ${index > 0 ? `<ark-autocomplete-separator class="${styles.Separator}"></ark-autocomplete-separator>` : ''}
    <ark-autocomplete-item-group-label class="${styles.ItemGroupLabel}">${type}</ark-autocomplete-item-group-label>
    ${produce
      .filter((entry) => entry.type === type)
      .map(item)
      .join('')}
  </ark-autocomplete-item-group>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}">
    <ark-autocomplete-label class="${styles.Label}">Produce</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. Basil" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-empty class="${styles.Empty}">No produce found</ark-autocomplete-empty>
        <ark-autocomplete-list class="${styles.List}">${types.map(group).join('')}</ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`
}
