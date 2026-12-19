import '@ark-ui/web/autocomplete'
import '@ark-ui/web/highlight'

import styles from 'styles/autocomplete.module.css'

const people = ['Alice Williams', 'Bob Johnson', 'Charlie Brown', 'Diana Ross', 'Jane Doe', 'John Smith']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}"><ark-highlight ignore-case>${label}</ark-highlight></ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}">
    <ark-autocomplete-label class="${styles.Label}">Assignee</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. John" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-empty class="${styles.Empty}">No people found</ark-autocomplete-empty>
        <ark-autocomplete-list class="${styles.List}">${people.map(item).join('')}</ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`

  root.querySelector('ark-autocomplete')!.addEventListener('valuechange', (event) => {
    for (const highlight of root.querySelectorAll('ark-highlight')) {
      highlight.query = event.detail.value
    }
  })
}
