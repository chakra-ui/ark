import { createElement, EllipsisVertical } from 'lucide'

import '@ark-ui/web/menu'

import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const messages = [
  { id: '1', sender: 'Alice Johnson', preview: 'Can you review the latest PR?' },
  { id: '2', sender: 'Bob Smith', preview: 'Meeting notes are attached.' },
  { id: '3', sender: 'Carol Davis', preview: 'The deploy finished successfully!' },
]

type Message = (typeof messages)[number]

const message = ({ id, sender, preview }: Message) => /* html */ `
  <div class="${styles.MessageItem}">
    <div class="${styles.MessageContent}">
      <div class="${styles.MessageSender}">${sender}</div>
      <div class="${styles.MessagePreview}">${preview}</div>
    </div>
    <ark-menu-trigger value="${id}">
      <button class="${styles.MessageAction}" aria-label="Actions for ${sender}">${createElement(EllipsisVertical, { 'aria-hidden': 'true' }).outerHTML}</button>
    </ark-menu-trigger>
  </div>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-menu placement="right-start" open="false" trigger-value="">
      <div class="${styles.MessageList}">${messages.map(message).join('')}</div>
      <button type="button" class="${button.Root}" data-open>Open Bob's actions</button>
      <ark-menu-positioner class="${styles.Positioner}">
        <ark-menu-content class="${styles.Content}">
          <ark-menu-list class="${styles.List}">
            <ark-menu-item-group name="actions">
              <ark-menu-item-group-label class="${styles.ItemGroupLabel}"></ark-menu-item-group-label>
              <ark-menu-item class="${styles.Item}" value="reply">Reply</ark-menu-item>
              <ark-menu-item class="${styles.Item}" value="archive">Archive</ark-menu-item>
              <ark-menu-item class="${styles.Item}" value="delete">Delete</ark-menu-item>
            </ark-menu-item-group>
          </ark-menu-list>
        </ark-menu-content>
      </ark-menu-positioner>
    </ark-menu>`

  const menuEl = root.querySelector('ark-menu')!

  const setTriggerValue = (value: string | null) => {
    menuEl.setAttribute('trigger-value', value ?? '')
    root.querySelector('ark-menu-item-group-label')!.textContent =
      messages.find((message) => message.id === value)?.sender ?? ''
  }

  menuEl.addEventListener('openchange', (event) => menuEl.setAttribute('open', String(event.detail.open)))
  menuEl.addEventListener('triggervaluechange', (event) => setTriggerValue(event.detail.value))
  root.querySelector('[data-open]')!.addEventListener('click', () => {
    setTriggerValue('2')
    menuEl.setAttribute('open', 'true')
  })
}
