import '@ark-ui/web/editable'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'

import styles from 'styles/editable.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-editable class="${styles.Root}" placeholder="Enter your bio">
      <ark-editable-label class="${field.Label}">Bio</ark-editable-label>
      <ark-editable-area class="${styles.Area}">
        <ark-editable-input><input class="${styles.Input}" /></ark-editable-input>
        <ark-editable-preview class="${styles.Preview}"></ark-editable-preview>
      </ark-editable-area>
    </ark-editable>
    <ark-field-helper-text class="${field.HelperText}">Click to edit your bio</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Bio is required</ark-field-error-text>
  </ark-field>`
}
