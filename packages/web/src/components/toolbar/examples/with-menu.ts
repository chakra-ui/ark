import { createElement, ChevronDown } from 'lucide'

import '@ark-ui/web/menu'
import '@ark-ui/web/toolbar'

import menu from 'styles/menu.module.css'
import styles from 'styles/toolbar.module.css'

const blocks = [
  { value: 'table', label: 'Table' },
  { value: 'image', label: 'Image' },
  { value: 'divider', label: 'Divider' },
]

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" aria-label="Document">
      <ark-menu>
        <ark-toolbar-item value="insert">
          <ark-menu-trigger>
            <button class="${styles.Item}">Insert ${createElement(ChevronDown, { 'aria-hidden': 'true' }).outerHTML}</button>
          </ark-menu-trigger>
        </ark-toolbar-item>
        <ark-menu-positioner class="${menu.Positioner}">
          <ark-menu-content class="${menu.Content}">
            <ark-menu-list class="${menu.List}">
              ${blocks.map((block) => `<ark-menu-item class="${menu.Item}" value="${block.value}">${block.label}</ark-menu-item>`).join('')}
            </ark-menu-list>
          </ark-menu-content>
        </ark-menu-positioner>
      </ark-menu>
    </ark-toolbar>
    <p class="${styles.Preview}">Nothing inserted yet</p>`

  const toolbar = host.querySelector('ark-toolbar')!
  const menuEl = host.querySelector('ark-menu')!
  const preview = host.querySelector('p')!
  const inserted: string[] = []

  toolbar.ready.then(() => {
    menuEl.ids = { trigger: toolbar.api!.getItemId('insert') }
  })

  menuEl.addEventListener('itemselect', (event) => {
    inserted.push(blocks.find((block) => block.value === event.detail.value)?.label ?? '')
    preview.textContent = `Inserted: ${inserted.join(', ')}`
  })
  root.replaceChildren(host)
}
