import '@ark-ui/web/fieldset'
import '@ark-ui/web/switch'

import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/switch.module.css'

const channels = [
  { value: 'email', label: 'Email', defaultChecked: true },
  { value: 'push', label: 'Push notifications', defaultChecked: true },
  { value: 'sms', label: 'Text messages', defaultChecked: false },
]

const item = (channel: (typeof channels)[number]) => /* html */ `
  <ark-switch name="channel" value="${channel.value}"${channel.defaultChecked ? ' default-checked' : ''}>
    <label class="${styles.Root}">
      <ark-switch-control class="${styles.Control}"><ark-switch-thumb class="${styles.Thumb}"></ark-switch-thumb></ark-switch-control>
      <ark-switch-label class="${styles.Label}">${channel.label}</ark-switch-label>
      <ark-switch-hidden-input></ark-switch-hidden-input>
    </label>
  </ark-switch>`

export function mount(root: HTMLElement) {
  const form = document.createElement('form')
  form.className = 'stack'
  form.innerHTML = /* html */ `
    <ark-fieldset>
      <fieldset class="${fieldset.Root}">
        <ark-fieldset-legend class="${fieldset.Legend}">Notify me by</ark-fieldset-legend>
        ${channels.map(item).join('')}
      </fieldset>
    </ark-fieldset>
    <div class="hstack">
      <button class="${button.Root}" type="submit">Save</button>
      <button class="${button.Root}" type="reset">Reset</button>
    </div>
    <output hidden></output>`

  const output = form.querySelector('output')!

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const selected = new FormData(form).getAll('channel')
    output.textContent = `Saved: ${selected.length ? selected.join(', ') : 'nothing'}`
    output.hidden = false
  })

  form.addEventListener('reset', () => {
    output.textContent = ''
    output.hidden = true
  })

  root.replaceChildren(form)
}
