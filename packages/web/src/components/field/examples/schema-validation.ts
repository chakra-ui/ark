import { z } from 'zod'

import '@ark-ui/web/field'

import styles from 'styles/field.module.css'

const passwordSchema = z
  .string()
  .min(8, 'At least 8 characters')
  .regex(/[A-Z]/, 'One uppercase letter')
  .regex(/[0-9]/, 'One number')

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${styles.Root}" required validation-mode="onChange">
    <ark-field-label><label class="${styles.Label}">Password</label></ark-field-label>
    <ark-field-input><input class="${styles.Input}" type="password" /></ark-field-input>
    <ark-field-error-text class="${styles.ErrorText}"></ark-field-error-text>
  </ark-field>`

  const field = root.querySelector('ark-field')!
  const errorText = root.querySelector('ark-field-error-text')!
  field.validate = ({ value }) => passwordSchema.safeParse(value).error?.issues.map((issue) => issue.message)
  field.addEventListener('validitychange', (event) => {
    errorText.replaceChildren(
      ...event.detail.errors.map((error) => {
        const line = document.createElement('div')
        line.textContent = error
        return line
      }),
    )
  })
}
