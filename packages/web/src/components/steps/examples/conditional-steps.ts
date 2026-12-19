import '@ark-ui/web/steps'

import button from 'styles/button.module.css'
import styles from 'styles/steps.module.css'

const items = [
  { value: 'usage', title: 'Usage' },
  { value: 'invite', title: 'Invite team' },
  { value: 'finish', title: 'Finish' },
]

const step = ({ value, title }: (typeof items)[number]) => /* html */ `
  <ark-steps-item class="${styles.Item}" value="${value}">
    <ark-steps-trigger>
      <button class="${styles.Trigger}">
        <ark-steps-indicator class="${styles.Indicator}"></ark-steps-indicator>
        <span>${title}</span>
      </button>
    </ark-steps-trigger>
    <ark-steps-separator class="${styles.Separator}"></ark-steps-separator>
  </ark-steps-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-steps class="${styles.Root}">
    <ark-steps-list class="${styles.List}">${items.map(step).join('')}</ark-steps-list>

    <ark-steps-content class="${styles.Content}" value="usage">
      <label><input type="radio" name="usage" value="team" checked /> With my team</label>
      <label><input type="radio" name="usage" value="solo" /> Just me</label>
    </ark-steps-content>

    <ark-steps-content class="${styles.Content}" value="invite">Invite teammates by email.</ark-steps-content>

    <ark-steps-content class="${styles.Content}" value="finish">You're all set.</ark-steps-content>

    <ark-steps-completed-content class="${styles.CompletedContent}">Setup complete.</ark-steps-completed-content>

    <div class="${styles.Actions}">
      <ark-steps-prev-trigger><button class="${button.Root}">Back</button></ark-steps-prev-trigger>
      <ark-steps-next-trigger><button class="${button.Root}" data-variant="solid">Next</button></ark-steps-next-trigger>
    </div>
  </ark-steps>`

  const render = () => {
    const solo = root.querySelector<HTMLInputElement>('input[value="solo"]')!.checked
    root.querySelector('ark-steps-item[value="invite"]')!.toggleAttribute('hidden', solo)
    const visible = [...root.querySelectorAll('ark-steps-item')].filter((item) => !item.hasAttribute('hidden'))
    visible.forEach((item, index) => {
      item.querySelector('ark-steps-indicator')!.textContent = String(index + 1)
    })
  }

  for (const radio of root.querySelectorAll('input[name="usage"]')) radio.addEventListener('change', render)
  render()
}
