import { createElement, X } from 'lucide'

import '@ark-ui/web/dialog'

import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-dialog open="false" trigger-value="">
      <div class="${button.Group}">
        ${users
          .map(
            (user) =>
              /* html */ `<ark-dialog-trigger value="${user.id}"><button class="${button.Root}">Edit ${user.name}</button></ark-dialog-trigger>`,
          )
          .join('')}
      </div>
      <button type="button" class="${button.Root}" data-open>Open Carol from code</button>
      <ark-dialog-backdrop class="${styles.Backdrop}"></ark-dialog-backdrop>
      <ark-dialog-positioner class="${styles.Positioner}">
        <ark-dialog-content class="${styles.Content}">
          <ark-dialog-title class="${styles.Title}"></ark-dialog-title>
          <ark-dialog-description class="${styles.Description}"></ark-dialog-description>
          <ark-dialog-close-trigger>
            <button class="${styles.CloseTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button>
          </ark-dialog-close-trigger>
        </ark-dialog-content>
      </ark-dialog-positioner>
    </ark-dialog>`

  const dialogEl = root.querySelector('ark-dialog')!

  const setTriggerValue = (value: string | null) => {
    const user = users.find((user) => user.id === value)
    dialogEl.setAttribute('trigger-value', value ?? '')
    root.querySelector('ark-dialog-title')!.textContent = user?.name ?? ''
    root.querySelector('ark-dialog-description')!.textContent = user?.email ?? ''
  }

  dialogEl.addEventListener('openchange', (event) => dialogEl.setAttribute('open', String(event.detail.open)))
  dialogEl.addEventListener('triggervaluechange', (event) => setTriggerValue(event.detail.value))
  root.querySelector('[data-open]')!.addEventListener('click', () => {
    setTriggerValue('3')
    dialogEl.setAttribute('open', 'true')
  })
}
