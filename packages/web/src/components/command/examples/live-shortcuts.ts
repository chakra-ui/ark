import { createHotkeys, formatHotkey } from '@ark-ui/web/hotkeys'
import { createElement, Search } from 'lucide'

import '@ark-ui/web/command'

import styles from 'styles/command.module.css'

const actions = [
  { value: 'sidebar', label: 'Toggle sidebar', status: 'Sidebar', hotkey: 'mod+shift+E', on: true },
  { value: 'lineNumbers', label: 'Toggle line numbers', status: 'Line numbers', hotkey: 'mod+shift+L', on: true },
  { value: 'wordWrap', label: 'Toggle word wrap', status: 'Word wrap', hotkey: 'alt+Z', on: false },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <div class="${styles.Status}">
      ${actions.map((action) => `<span data-setting="${action.value}" ${action.on ? 'data-on' : ''}>${action.status}</span>`).join('')}
    </div>
    <ark-command class="${styles.Root}">
      <ark-command-label class="${styles.Label}">Run a command, or press its shortcut anywhere</ark-command-label>
      <ark-command-control class="${styles.Control}">
        ${createElement(Search, { 'aria-hidden': 'true' }).outerHTML}
        <ark-command-input><input class="${styles.Input}" placeholder="Type a command..." /></ark-command-input>
      </ark-command-control>
      <ark-command-list class="${styles.List}">
        ${actions
          .map(
            (action) => /* html */ `
        <ark-command-item class="${styles.Item}" value="${action.value}">
          <ark-command-item-text class="${styles.ItemText}">${action.label}</ark-command-item-text>
          <kbd class="${styles.Shortcut}">${formatHotkey(action.hotkey)}</kbd>
        </ark-command-item>`,
          )
          .join('')}
      </ark-command-list>
      <ark-command-empty class="${styles.Empty}">No commands found</ark-command-empty>
    </ark-command>
  </div>`

  const toggle = (value: string) => {
    root.querySelector(`[data-setting="${value}"]`)?.toggleAttribute('data-on')
  }

  createHotkeys(
    actions.map((action) => ({
      hotkey: action.hotkey,
      label: action.label,
      action: () => toggle(action.value),
    })),
  )

  root.querySelector('ark-command')!.addEventListener('itemselect', (event) => toggle(event.detail.itemValue))
}
