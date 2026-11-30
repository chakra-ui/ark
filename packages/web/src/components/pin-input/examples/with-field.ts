import '@ark-ui/web/pin-input'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'

import styles from 'styles/pin-input.module.css'

const input = () => /* html */ `<ark-pin-input-input><input class="${styles.Input}" /></ark-pin-input-input>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-pin-input class="${styles.Root}">
      <ark-pin-input-label class="${styles.Label}">Label</ark-pin-input-label>
      <ark-pin-input-control class="${styles.Control}">
        ${Array.from({ length: 3 }, () => input()).join('')}
      </ark-pin-input-control>
      <ark-pin-input-hidden-input></ark-pin-input-hidden-input>
    </ark-pin-input>
    <ark-field-helper-text class="${field.HelperText}">Additional Info</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Error Info</ark-field-error-text>
  </ark-field>`
}
