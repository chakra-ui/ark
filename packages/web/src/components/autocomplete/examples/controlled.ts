import { createElement, X } from 'lucide'

import '@ark-ui/web/autocomplete'

import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const languages = ['Go', 'JavaScript', 'Kotlin', 'Python', 'Ruby', 'Rust', 'Swift', 'TypeScript']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <ark-autocomplete class="${styles.Root}" value="">
      <ark-autocomplete-label class="${styles.Label}">Language</ark-autocomplete-label>
      <ark-autocomplete-control class="${styles.Control}">
        <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. Rust" /></ark-autocomplete-input>
        <div class="${styles.Indicators}">
          <ark-autocomplete-clear-trigger><button class="${styles.ClearTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-autocomplete-clear-trigger>
        </div>
      </ark-autocomplete-control>
      <ark-autocomplete-positioner class="${styles.Positioner}">
        <ark-autocomplete-content class="${styles.Content}">
          <ark-autocomplete-list class="${styles.List}">${languages.map(item).join('')}</ark-autocomplete-list>
        </ark-autocomplete-content>
      </ark-autocomplete-positioner>
    </ark-autocomplete>
    <output class="${styles.Output}">Value: empty</output>
    <button type="button" class="${button.Root}">Set to TypeScript</button>
  </div>`

  const autocomplete = root.querySelector('ark-autocomplete')!
  const output = root.querySelector('output')!

  const updateValue = (value: string) => {
    autocomplete.setAttribute('value', value)
    output.textContent = `Value: ${value || 'empty'}`
  }

  autocomplete.addEventListener('valuechange', (event) => updateValue(event.detail.value))
  root.querySelector(`.${button.Root}`)!.addEventListener('click', () => updateValue('TypeScript'))
}
