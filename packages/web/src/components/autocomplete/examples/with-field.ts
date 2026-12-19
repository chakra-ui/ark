import '@ark-ui/web/autocomplete'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'
import styles from 'styles/autocomplete.module.css'

const departments = ['Accounting', 'Design', 'Engineering', 'Legal', 'Marketing', 'Sales']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}" required invalid>
    <ark-autocomplete class="${styles.Root}">
      <ark-autocomplete-label class="${styles.Label}">Department</ark-autocomplete-label>
      <ark-autocomplete-control class="${styles.Control}">
        <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. Design" /></ark-autocomplete-input>
      </ark-autocomplete-control>
      <ark-autocomplete-positioner class="${styles.Positioner}">
        <ark-autocomplete-content class="${styles.Content}">
          <ark-autocomplete-list class="${styles.List}">${departments.map(item).join('')}</ark-autocomplete-list>
        </ark-autocomplete-content>
      </ark-autocomplete-positioner>
    </ark-autocomplete>
    <ark-field-helper-text class="${field.HelperText}">Pick a department or type your own</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Department is required</ark-field-error-text>
  </ark-field>`

  const fieldEl = root.querySelector('ark-field')!
  const autocomplete = root.querySelector('ark-autocomplete')!

  autocomplete.addEventListener('valuechange', (event) => {
    fieldEl.toggleAttribute('invalid', event.detail.value.trim() === '')
  })
}
