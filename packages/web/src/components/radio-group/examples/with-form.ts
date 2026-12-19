import '@ark-ui/web/radio-group'
import '@ark-ui/web/fieldset'

import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/radio-group.module.css'

const lengths = [
  { value: '15', label: '15 min · quick question' },
  { value: '30', label: '30 min · product demo' },
  { value: '60', label: '60 min · onboarding session' },
]

const item = ({ value, label }: { value: string; label: string }) => /* html */ `
  <ark-radio-group-item value="${value}">
    <label class="${styles.Item}">
      <ark-radio-group-item-control class="${styles.ItemControl}"></ark-radio-group-item-control>
      <ark-radio-group-item-text class="${styles.ItemText}">${label}</ark-radio-group-item-text>
      <ark-radio-group-item-hidden-input></ark-radio-group-item-hidden-input>
    </label>
  </ark-radio-group-item>`

export function mount(root: HTMLElement) {
  const form = document.createElement('form')
  form.className = 'stack'
  form.noValidate = true
  form.innerHTML = /* html */ `
    <ark-fieldset>
      <fieldset class="${fieldset.Root}">
        <ark-fieldset-legend class="${fieldset.Legend}">Meeting length</ark-fieldset-legend>
        <ark-radio-group class="${styles.Root}" name="length" required>
          ${lengths.map(item).join('')}
        </ark-radio-group>
        <ark-fieldset-error-text class="${fieldset.ErrorText}">Choose how long you need.</ark-fieldset-error-text>
      </fieldset>
    </ark-fieldset>
    <div class="hstack">
      <button class="${button.Root}" type="submit">Book call</button>
      <button class="${button.Root}" type="reset">Reset</button>
    </div>
    <output hidden></output>`

  const fieldsetEl = form.querySelector('ark-fieldset')!
  const output = form.querySelector('output')!

  const setBooked = (text: string | null) => {
    output.textContent = text ?? ''
    output.hidden = !text
  }

  form.querySelector('ark-radio-group')!.addEventListener('valuechange', () => {
    fieldsetEl.toggleAttribute('invalid', false)
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const length = new FormData(form).get('length')
    fieldsetEl.toggleAttribute('invalid', !length)
    setBooked(length ? `Booked a ${length} min call` : null)
  })

  form.addEventListener('reset', () => {
    fieldsetEl.toggleAttribute('invalid', false)
    setBooked(null)
  })

  root.replaceChildren(form)
}
