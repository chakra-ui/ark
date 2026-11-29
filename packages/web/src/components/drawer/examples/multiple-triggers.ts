import { createElement, X } from 'lucide'

import '@ark-ui/web/drawer'

import button from 'styles/button.module.css'
import styles from 'styles/drawer.module.css'
import field from 'styles/field.module.css'

const closeIcon = createElement(X, { 'aria-hidden': 'true' }).outerHTML

const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
]

const trigger = ({ id, name }: { id: string; name: string }) =>
  /* html */ `<ark-drawer-trigger value="${id}"><button class="${button.Root}">Edit ${name}</button></ark-drawer-trigger>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-drawer swipe-direction="end">
    <div class="${button.Group}">${users.map(trigger).join('')}</div>
    <ark-drawer-backdrop class="${styles.Backdrop}"></ark-drawer-backdrop>
    <ark-drawer-positioner class="${styles.Positioner}">
      <ark-drawer-content class="${styles.Content}">
        <ark-drawer-grabber class="${styles.Grabber}">
          <ark-drawer-grabber-indicator class="${styles.GrabberIndicator}"></ark-drawer-grabber-indicator>
        </ark-drawer-grabber>
        <ark-drawer-title class="${styles.Title}">Edit User</ark-drawer-title>
        <div class="stack">
          <div class="${field.Root}">
            <label class="${field.Label}" for="drawer-user-name">Name</label>
            <input class="${field.Input}" id="drawer-user-name" name="name" />
          </div>
          <div class="${field.Root}">
            <label class="${field.Label}" for="drawer-user-email">Email</label>
            <input class="${field.Input}" id="drawer-user-email" name="email" />
          </div>
          <div class="${button.Group}">
            <ark-drawer-close-trigger><button class="${button.Root}">Cancel</button></ark-drawer-close-trigger>
            <ark-drawer-close-trigger><button class="${button.Root}" data-variant="solid">Save Changes</button></ark-drawer-close-trigger>
          </div>
        </div>
        <ark-drawer-close-trigger><button class="${styles.CloseTrigger}" aria-label="Close">${closeIcon}</button></ark-drawer-close-trigger>
      </ark-drawer-content>
    </ark-drawer-positioner>
  </ark-drawer>`

  root.querySelector('ark-drawer')!.addEventListener('triggervaluechange', (event) => {
    const user = users.find((user) => user.id === event.detail.value)
    if (!user) return
    root.querySelector<HTMLInputElement>('input[name=name]')!.value = user.name
    root.querySelector<HTMLInputElement>('input[name=email]')!.value = user.email
  })
}
