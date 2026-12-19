import '@ark-ui/web/menu'

import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const menus = [
  { value: 'file', label: 'File', items: ['New file', 'Open…', 'Save', 'Save as…'] },
  { value: 'edit', label: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
  { value: 'view', label: 'View', items: ['Zoom in', 'Zoom out', 'Toggle full screen'] },
]

type Menu = (typeof menus)[number]

const trigger = (menu: Menu) =>
  /* html */ `<ark-menu-trigger value="${menu.value}"><button class="${button.Root}">${menu.label}</button></ark-menu-trigger>`

const content = (menu: Menu) => /* html */ `
  <ark-menu-content value="${menu.value}" class="${styles.ViewportContent}">
    <ark-menu-list class="${styles.List}">
      ${menu.items.map((item) => /* html */ `<ark-menu-item value="${menu.value}:${item}" class="${styles.Item}">${item}</ark-menu-item>`).join('')}
    </ark-menu-list>
  </ark-menu-content>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-menu placement="bottom-start">
      <div class="${button.Group}">${menus.map(trigger).join('')}</div>
      <ark-menu-positioner class="${styles.AnimatedPositioner}">
        <ark-menu-viewport class="${styles.Viewport}">${menus.map(content).join('')}</ark-menu-viewport>
      </ark-menu-positioner>
    </ark-menu>`
}
