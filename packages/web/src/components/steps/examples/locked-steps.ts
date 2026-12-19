import '@ark-ui/web/steps'

import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

const items = [
  { value: 'password', title: 'Confirm password' },
  { value: 'scan', title: 'Scan QR code' },
  { value: 'verify', title: 'Enter code' },
]

const step = ({ value, title }: (typeof items)[number], index: number) => /* html */ `
  <ark-steps-item class="${styles.Item}" value="${value}">
    <ark-steps-trigger>
      <button class="${styles.Trigger}">
        <ark-steps-indicator class="${styles.Indicator}">${index + 1}</ark-steps-indicator>
        <span>${title}</span>
      </button>
    </ark-steps-trigger>
    <ark-steps-separator class="${styles.Separator}"></ark-steps-separator>
  </ark-steps-item>`

const isCode = (value: string) => /^\d{6}$/.test(value)

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-steps class="${styles.Root}" linear>
    <ark-steps-list class="${styles.List}">${items.map(step).join('')}</ark-steps-list>

    <ark-steps-content class="${styles.Content}" value="password">
      <div class="${field.Root}">
        <label class="${field.Label}" for="2fa-password">Password</label>
        <input id="2fa-password" type="password" class="${field.Input}" />
      </div>
    </ark-steps-content>

    <ark-steps-content class="${styles.Content}" value="scan">Scan the QR code with your authenticator app.</ark-steps-content>

    <ark-steps-content class="${styles.Content}" value="verify">
      <div class="${field.Root}">
        <label class="${field.Label}" for="2fa-code">6-digit code</label>
        <input id="2fa-code" inputmode="numeric" class="${field.Input}" />
      </div>
    </ark-steps-content>

    <ark-steps-completed-content class="${styles.CompletedContent}">
      Two-factor authentication is on. The earlier steps are locked.
    </ark-steps-completed-content>

    <div class="${styles.Actions}">
      <ark-steps-prev-trigger><button class="${button.Root}">Back</button></ark-steps-prev-trigger>
      <ark-steps-next-trigger><button class="${button.Root}" data-variant="solid">Next</button></ark-steps-next-trigger>
    </div>
  </ark-steps>`

  const password = root.querySelector<HTMLInputElement>('[id="2fa-password"]')!
  const code = root.querySelector<HTMLInputElement>('[id="2fa-code"]')!
  const itemEl = (value: string) => root.querySelector(`ark-steps-item[value="${value}"]`)!
  let verified = false

  const render = () => {
    itemEl('password').toggleAttribute('invalid', !password.value)
    itemEl('verify').toggleAttribute('invalid', !isCode(code.value))
    for (const item of items) itemEl(item.value).toggleAttribute('locked', verified)
  }

  password.addEventListener('input', render)
  code.addEventListener('input', render)
  root.querySelector('ark-steps-next-trigger button')!.addEventListener('click', () => {
    if (!isCode(code.value)) return
    verified = true
    render()
  })
  render()
}
