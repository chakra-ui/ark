import '@ark-ui/web/field'

import styles from 'styles/field.module.css'

const takenUsernames = ['admin', 'ark', 'zag']

const checkUsername = (value: string) =>
  new Promise<string | undefined>((resolve) => {
    setTimeout(() => resolve(takenUsernames.includes(value.toLowerCase()) ? 'Username is taken' : undefined), 500)
  })

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${styles.Root}" required validation-mode="onChange">
    <ark-field-label><label class="${styles.Label}">Username</label></ark-field-label>
    <ark-field-input><input class="${styles.Input}" placeholder="Try admin" /></ark-field-input>
    <ark-field-indicator type="validating" class="${styles.HelperText}">Checking availability...</ark-field-indicator>
    <ark-field-error-text class="${styles.ErrorText}"></ark-field-error-text>
  </ark-field>`

  const field = root.querySelector('ark-field')!
  const errorText = root.querySelector('ark-field-error-text')!
  field.validate = ({ value }) => checkUsername(value)
  field.addEventListener('validitychange', (event) => {
    errorText.textContent = event.detail.errors[0] ?? ''
  })
}
