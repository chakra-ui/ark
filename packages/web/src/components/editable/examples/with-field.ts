import '@ark-ui/web/editable'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'

import styles from 'styles/editable.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-field-label class="${field.Label}">Bio</ark-field-label>
    <ark-editable>
      <div class="${styles.Area}">
        <ark-editable-input><input class="${styles.Input}" placeholder="Enter your bio" /></ark-editable-input>
        <ark-editable-preview class="${styles.Preview}">Enter your bio</ark-editable-preview>
      </div>
    </ark-editable>
    <ark-field-helper-text class="${field.HelperText}">Click to edit your bio</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Bio is required</ark-field-error-text>
  </ark-field>`

  const el = root.querySelector('ark-editable')!
  const preview = root.querySelector('ark-editable-preview')!
  el.addEventListener('commit', (event) => {
    el.setAttribute('value', event.detail.text)
    preview.textContent = event.detail.text || 'Enter your bio'
  })
}
