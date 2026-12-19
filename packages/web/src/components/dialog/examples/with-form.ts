import '@ark-ui/web/dialog'
import '@ark-ui/web/field'

import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'
import field from 'styles/field.module.css'

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <output>Invited: nobody yet</output>
    <ark-dialog open="false">
      <ark-dialog-trigger><button class="${button.Root}">Invite teammate</button></ark-dialog-trigger>
      <ark-dialog-backdrop class="${styles.Backdrop}"></ark-dialog-backdrop>
      <ark-dialog-positioner class="${styles.Positioner}">
        <ark-dialog-content class="${styles.Content}">
          <form novalidate>
            <ark-dialog-title class="${styles.Title}">Invite a teammate</ark-dialog-title>
            <ark-dialog-description class="${styles.Description}">They'll get an email with a link to join the workspace.</ark-dialog-description>
            <div class="${styles.Body}">
              <ark-field class="${field.Root}">
                <ark-field-label><label class="${field.Label}">Email</label></ark-field-label>
                <ark-field-input><input class="${field.Input}" name="email" type="email" placeholder="name@company.com" /></ark-field-input>
                <ark-field-error-text class="${field.ErrorText}">Enter a valid email address.</ark-field-error-text>
              </ark-field>
            </div>
            <div class="${styles.Actions}">
              <ark-dialog-close-trigger><button type="button" class="${button.Root}">Cancel</button></ark-dialog-close-trigger>
              <button type="submit" class="${button.Root}" data-variant="solid">Send invite</button>
            </div>
          </form>
        </ark-dialog-content>
      </ark-dialog-positioner>
    </ark-dialog>
  </div>`

  const invited: string[] = []
  const dialogEl = root.querySelector('ark-dialog')!
  const fieldEl = root.querySelector('ark-field')!
  const form = root.querySelector('form')!
  const output = root.querySelector('output')!

  dialogEl.addEventListener('openchange', (event) => {
    dialogEl.setAttribute('open', String(event.detail.open))
    fieldEl.toggleAttribute('invalid', false)
  })

  root.querySelector('input')!.addEventListener('input', () => {
    fieldEl.toggleAttribute('invalid', false)
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const email = new FormData(form).get('email')?.toString().trim() ?? ''
    if (!isEmail(email)) {
      fieldEl.toggleAttribute('invalid', true)
      return
    }
    invited.push(email)
    output.textContent = `Invited: ${invited.join(', ')}`
    dialogEl.setAttribute('open', 'false')
  })
}
