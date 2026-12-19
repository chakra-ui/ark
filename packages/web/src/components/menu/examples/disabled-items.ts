import { createElement, ChevronDown } from 'lucide'

import '@ark-ui/web/menu'

import field from 'styles/field.module.css'
import styles from 'styles/menu.module.css'

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = 'stack'
  host.innerHTML = /* html */ `
  <input class="${field.Input}" aria-label="Note" placeholder="Type a note, then open Edit" />
  <ark-menu>
    <ark-menu-trigger>
      <button class="${styles.Trigger}">
        Edit
        <ark-menu-indicator class="${styles.Indicator}">${createElement(ChevronDown, { 'aria-hidden': 'true' }).outerHTML}</ark-menu-indicator>
      </button>
    </ark-menu-trigger>
    <ark-menu-positioner class="${styles.Positioner}">
      <ark-menu-content class="${styles.Content}">
        <ark-menu-list class="${styles.List}">
          <ark-menu-item class="${styles.Item}" value="cut" disabled>Cut</ark-menu-item>
          <ark-menu-item class="${styles.Item}" value="copy" disabled>Copy</ark-menu-item>
          <ark-menu-item class="${styles.Item}" value="paste" disabled>Paste</ark-menu-item>
          <ark-menu-separator class="${styles.Separator}"></ark-menu-separator>
          <ark-menu-item class="${styles.Item}" value="clear" disabled>Clear</ark-menu-item>
        </ark-menu-list>
      </ark-menu-content>
    </ark-menu-positioner>
  </ark-menu>`

  const input = host.querySelector('input')!
  const item = (value: string) => host.querySelector(`ark-menu-item[value="${value}"]`)!
  let clipboard = ''

  const sync = () => {
    const empty = !input.value
    item('cut').toggleAttribute('disabled', empty)
    item('copy').toggleAttribute('disabled', empty)
    item('clear').toggleAttribute('disabled', empty)
    item('paste').toggleAttribute('disabled', !clipboard)
  }

  input.addEventListener('input', sync)
  host.querySelector('ark-menu')!.addEventListener('itemselect', (event) => {
    const { value } = event.detail ?? {}
    if (value === 'cut') {
      clipboard = input.value
      input.value = ''
    }
    if (value === 'copy') clipboard = input.value
    if (value === 'paste') input.value += clipboard
    if (value === 'clear') input.value = ''
    sync()
  })

  root.replaceChildren(host)
}
