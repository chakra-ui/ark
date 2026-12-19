import { FieldApi, FormApi } from '@tanstack/form-core'
import '@ark-ui/web/field'

import button from 'styles/button.module.css'
import styles from 'styles/field.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <form class="stack" novalidate>
    <ark-field class="${styles.Root}" required>
      <ark-field-label><label class="${styles.Label}">Username</label></ark-field-label>
      <ark-field-input><input class="${styles.Input}" name="username" /></ark-field-input>
      <ark-field-helper-text class="${styles.HelperText}">Validated by TanStack Form on blur</ark-field-helper-text>
      <ark-field-error-text class="${styles.ErrorText}"></ark-field-error-text>
    </ark-field>
    <button class="${button.Root}" type="submit">Submit</button>
  </form>`

  const formEl = root.querySelector('form')!
  const fieldEl = root.querySelector('ark-field')!
  const input = root.querySelector<HTMLInputElement>('input[name=username]')!
  const errorText = root.querySelector('ark-field-error-text')!

  const form = new FormApi({
    defaultValues: { username: '' },
    onSubmit: ({ value }) => window.alert(JSON.stringify(value)),
  })

  const field = new FieldApi({
    form,
    name: 'username',
    validators: {
      onBlur: ({ value }) => (value.trim().length < 3 ? 'Use at least 3 characters' : undefined),
    },
  })

  const render = () => {
    const { value, meta } = field.state
    if (input.value !== value) input.value = value
    fieldEl.toggleAttribute('invalid', !meta.isValid)
    fieldEl.setAttribute('dirty', String(meta.isDirty))
    fieldEl.setAttribute('touched', String(meta.isTouched))
    errorText.textContent = meta.errors.join(', ')
  }

  form.mount()
  field.mount()
  field.store.subscribe(render)
  render()

  input.addEventListener('input', () => field.handleChange(input.value))
  input.addEventListener('blur', () => field.handleBlur())
  formEl.addEventListener('submit', (event) => {
    event.preventDefault()
    form.handleSubmit()
  })
}
