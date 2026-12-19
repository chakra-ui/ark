import '@ark-ui/web/autocomplete'

import styles from 'styles/autocomplete.module.css'

const teams = ['Design', 'Engineering', 'Finance', 'Marketing', 'Operations', 'Sales', 'Support']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}" open-on-click>
    <ark-autocomplete-label class="${styles.Label}">Team</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="Click to see all teams" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-empty class="${styles.Empty}">No teams found</ark-autocomplete-empty>
        <ark-autocomplete-list class="${styles.List}">${teams.map(item).join('')}</ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`
}
