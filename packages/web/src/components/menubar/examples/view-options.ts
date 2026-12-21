import { createElement, Check } from 'lucide'

import '@ark-ui/web/menu'
import '@ark-ui/web/menubar'

import menu from 'styles/menu.module.css'
import styles from 'styles/menubar.module.css'

const check = createElement(Check, { 'aria-hidden': 'true' }).outerHTML

const indicator = /* html */ `<ark-menu-item-indicator class="${menu.ItemIndicator}">${check}</ark-menu-item-indicator>`

const checkboxItem = (value: string, label: string, shortcut: string) => /* html */ `
  <ark-menu-checkbox-item class="${menu.CheckboxItem} ${styles.OptionItem}" value="${value}" checked>
    ${indicator}
    <ark-menu-item-text class="${menu.ItemText}">${label}</ark-menu-item-text>
    <span class="${styles.Shortcut}">${shortcut}</span>
  </ark-menu-checkbox-item>`

const radioItem = (level: string) => /* html */ `
  <ark-menu-radio-item class="${menu.RadioItem} ${styles.OptionItem}" value="${level}">
    ${indicator}
    <ark-menu-item-text class="${menu.ItemText}">${level}%</ark-menu-item-text>
  </ark-menu-radio-item>`

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-menubar class="${styles.Root}">
      <ark-menu>
        <ark-menu-trigger><button class="${styles.Trigger}">File</button></ark-menu-trigger>
        <ark-menu-positioner class="${menu.Positioner}">
          <ark-menu-content class="${menu.Content}">
            <ark-menu-list class="${menu.List}">
              <ark-menu-item class="${menu.Item}" value="new">New <span class="${styles.Shortcut}">⌘N</span></ark-menu-item>
              <ark-menu-item class="${menu.Item}" value="save">Save <span class="${styles.Shortcut}">⌘S</span></ark-menu-item>
            </ark-menu-list>
          </ark-menu-content>
        </ark-menu-positioner>
      </ark-menu>
      <ark-menu>
        <ark-menu-trigger><button class="${styles.Trigger}">View</button></ark-menu-trigger>
        <ark-menu-positioner class="${menu.Positioner}">
          <ark-menu-content class="${menu.Content}">
            <ark-menu-list class="${menu.List}">
              ${checkboxItem('ruler', 'Show ruler', '⌘⇧R')}
              ${checkboxItem('wrap', 'Word wrap', '⌥Z')}
              <ark-menu-separator class="${menu.Separator}"></ark-menu-separator>
              <ark-menu-radio-item-group class="${menu.ItemGroup}" name="zoom" value="100">
                <ark-menu-item-group-label class="${menu.ItemGroupLabel}">Zoom</ark-menu-item-group-label>
                ${['75', '100', '125'].map(radioItem).join('')}
              </ark-menu-radio-item-group>
            </ark-menu-list>
          </ark-menu-content>
        </ark-menu-positioner>
      </ark-menu>
    </ark-menubar>
    <div class="${styles.Document}">
      <div class="${styles.Ruler}"></div>
      <p class="${styles.Page}" data-zoom="100">
        The launch checklist covers pricing, docs, the changelog, and the support rota for the first week after release.
      </p>
    </div>`

  const ruler = host.querySelector<HTMLElement>(`.${styles.Ruler}`)!
  const page = host.querySelector('p')!
  const rulerItem = host.querySelector('ark-menu-checkbox-item[value=ruler]')!
  const wrapItem = host.querySelector('ark-menu-checkbox-item[value=wrap]')!

  rulerItem.addEventListener('checkedchange', () => {
    ruler.hidden = !rulerItem.hasAttribute('checked')
  })
  wrapItem.addEventListener('checkedchange', () => {
    page.toggleAttribute('data-nowrap', !wrapItem.hasAttribute('checked'))
  })
  host.querySelector('ark-menu-radio-item-group')!.addEventListener('valuechange', (event) => {
    page.dataset.zoom = (event as CustomEvent<{ value: string }>).detail.value
  })
  root.replaceChildren(host)
}
