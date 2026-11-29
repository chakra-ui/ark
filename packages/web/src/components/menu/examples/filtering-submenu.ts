import { createElement, ChevronDown } from 'lucide'

import { createFilter } from '@ark-ui/web/locale'
import { createListCollection } from '@ark-ui/web/menu'

import styles from 'styles/menu.module.css'

interface Item {
  label: string
  value: string
}

const fileActions: Item[] = [
  { label: 'Rename', value: 'rename' },
  { label: 'Duplicate', value: 'duplicate' },
  { label: 'Download a copy', value: 'download' },
  { label: 'Delete', value: 'delete' },
]

const folders: Item[] = [
  { label: 'Inbox', value: 'inbox' },
  { label: 'Projects', value: 'projects' },
  { label: 'Archive', value: 'archive' },
  { label: 'Design reviews', value: 'design-reviews' },
  { label: 'Personal', value: 'personal' },
  { label: 'Receipts', value: 'receipts' },
]

const sharingOptions: Item[] = [
  { label: 'Email', value: 'email' },
  { label: 'Message', value: 'message' },
  { label: 'Copy link', value: 'copy-link' },
]

const item = ({ value, label }: Item) =>
  /* html */ `<ark-menu-item class="${styles.Item}" value="${value}">${label}</ark-menu-item>`

export function mount(root: HTMLElement) {
  const { contains } = createFilter({ sensitivity: 'base' })

  root.innerHTML = /* html */ `
  <ark-menu popup-type="dialog">
    <ark-menu-trigger>
      <button class="${styles.Trigger}">File<ark-menu-indicator class="${styles.Indicator}">${createElement(ChevronDown, { 'aria-hidden': 'true' }).outerHTML}</ark-menu-indicator></button>
    </ark-menu-trigger>
    <ark-menu-positioner class="${styles.Positioner}">
      <ark-menu-content class="${styles.Content}">
        <ark-menu-input><input class="${styles.Input}" aria-label="Filter actions" placeholder="Search actions..." /></ark-menu-input>
        <div class="${styles.Empty}" hidden>No actions found</div>
        <ark-menu-list class="${styles.List}">
          ${fileActions.map(item).join('')}
          <ark-menu popup-type="dialog" data-submenu="move-to">
            <ark-menu-trigger-item class="${styles.TriggerItem}">Move to folder</ark-menu-trigger-item>
            <ark-menu-positioner class="${styles.Positioner}">
              <ark-menu-content class="${styles.Content}">
                <ark-menu-input><input class="${styles.Input}" aria-label="Filter folders" placeholder="Search folders..." /></ark-menu-input>
                <div class="${styles.Empty}" hidden>No folders found</div>
                <ark-menu-list class="${styles.List}">
                  <template>
                    <ark-menu-item class="${styles.Item}"><ark-menu-item-text></ark-menu-item-text></ark-menu-item>
                  </template>
                </ark-menu-list>
              </ark-menu-content>
            </ark-menu-positioner>
          </ark-menu>
          <ark-menu data-submenu="share">
            <ark-menu-trigger-item class="${styles.TriggerItem}">Share</ark-menu-trigger-item>
            <ark-menu-positioner class="${styles.Positioner}">
              <ark-menu-content class="${styles.Content}">
                <ark-menu-list class="${styles.List}">${sharingOptions.map(item).join('')}</ark-menu-list>
              </ark-menu-content>
            </ark-menu-positioner>
          </ark-menu>
        </ark-menu-list>
      </ark-menu-content>
    </ark-menu-positioner>
  </ark-menu>`

  const menu = root.querySelector('ark-menu')!
  const list = menu.querySelector('ark-menu-list')!
  const input = menu.querySelector('input')!
  const empty = menu.querySelector<HTMLElement>(`.${styles.Empty}`)!
  const actionItems = [...list.querySelectorAll<HTMLElement>(':scope > ark-menu-item')]
  const moveTo = list.querySelector<HTMLElementTagNameMap['ark-menu']>('[data-submenu="move-to"]')!
  const share = list.querySelector<HTMLElement>('[data-submenu="share"]')!

  const folderInput = moveTo.querySelector('input')!
  const folderEmpty = moveTo.querySelector<HTMLElement>(`.${styles.Empty}`)!

  const renderFolders = () => {
    const visible = folders.filter((folder) => contains(folder.label, folderInput.value))
    moveTo.collection = createListCollection({ items: visible })
    folderEmpty.hidden = visible.length > 0
  }

  const render = () => {
    const query = input.value
    const visibleActions = actionItems.filter((node) => contains(node.textContent ?? '', query))
    const showMoveTo = contains('Move to folder', query)
    const showShare = contains('Share', query)
    const nodes = [...visibleActions, ...(showMoveTo ? [moveTo] : []), ...(showShare ? [share] : [])]

    for (const node of [...actionItems, moveTo, share]) if (!nodes.includes(node)) node.remove()
    nodes.forEach((node, index) => {
      if (list.children[index] !== node) list.insertBefore(node, list.children[index] ?? null)
    })
    empty.hidden = !(visibleActions.length === 0 && !showMoveTo && !showShare)
  }

  input.addEventListener('input', render)
  menu.addEventListener('exitcomplete', () => {
    input.value = ''
    render()
  })
  folderInput.addEventListener('input', renderFolders)
  moveTo.addEventListener('exitcomplete', () => {
    folderInput.value = ''
    renderFolders()
  })

  renderFolders()
  render()
}
