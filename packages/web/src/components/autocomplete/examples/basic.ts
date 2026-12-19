import { createElement, ChevronDown, X } from 'lucide'

import '@ark-ui/web/autocomplete'

import styles from 'styles/autocomplete.module.css'

const fruits = ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Pineapple', 'Strawberry']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}">
    <ark-autocomplete-label class="${styles.Label}">Fruit</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. Apple" /></ark-autocomplete-input>
      <div class="${styles.Indicators}">
        <ark-autocomplete-clear-trigger><button class="${styles.ClearTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-autocomplete-clear-trigger>
        <ark-autocomplete-trigger><button class="${styles.Trigger}">${createElement(ChevronDown, { 'aria-hidden': 'true' }).outerHTML}</button></ark-autocomplete-trigger>
      </div>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-empty class="${styles.Empty}">No fruits found</ark-autocomplete-empty>
        <ark-autocomplete-list class="${styles.List}">${fruits.map(item).join('')}</ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`
}
