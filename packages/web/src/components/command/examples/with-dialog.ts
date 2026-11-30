import { createElement, CornerDownLeft, FilePlus, FolderOpen, Save, Search, Settings, Terminal } from 'lucide'

import '@ark-ui/web/command'
import type { CommandEventMap } from '@ark-ui/web/command'
import '@ark-ui/web/dialog'
import { createHotkey } from '@ark-ui/web/hotkeys'

import button from 'styles/button.module.css'
import styles from 'styles/command.module.css'

type IconNode = Parameters<typeof createElement>[0]

const icon = (node: IconNode) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

interface CommandItem {
  value: string
  label: string
  icon: IconNode
  shortcut: string
}

const commands: CommandItem[] = [
  { value: 'new-file', label: 'New file', icon: FilePlus, shortcut: '⌘N' },
  { value: 'open-file', label: 'Open file', icon: FolderOpen, shortcut: '⌘O' },
  { value: 'save', label: 'Save', icon: Save, shortcut: '⌘S' },
  { value: 'terminal', label: 'Toggle terminal', icon: Terminal, shortcut: '⌃`' },
  { value: 'settings', label: 'Open settings', icon: Settings, shortcut: '⌘,' },
]

const hints = [
  { key: '↑↓', label: 'Navigate' },
  { key: icon(CornerDownLeft), label: 'Run' },
  { key: 'esc', label: 'Close' },
]

const item = ({ value, label, icon: node, shortcut }: CommandItem) => /* html */ `
  <ark-command-item class="${styles.Item}" value="${value}">
    <span class="${styles.ItemStart}">${icon(node)}<ark-command-item-text class="${styles.ItemText}">${label}</ark-command-item-text></span>
    <kbd class="${styles.Shortcut}">${shortcut}</kbd>
  </ark-command-item>`

const hint = ({ key, label }: { key: string; label: string }) => /* html */ `
  <span class="${styles.FooterHint}"><kbd class="${styles.Shortcut}">${key}</kbd> ${label}</span>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <output>Ran: nothing yet</output>
    <ark-dialog open="false" unmount-on-exit>
      <ark-dialog-trigger><button class="${button.Root}">Search commands <kbd>⌘K</kbd></button></ark-dialog-trigger>
      <ark-dialog-backdrop class="${styles.Backdrop}"></ark-dialog-backdrop>
      <ark-dialog-positioner class="${styles.Positioner}">
        <ark-dialog-content class="${styles.Content}" aria-label="Command palette">
          <template>
            <ark-command class="${styles.Root}">
              <ark-command-label class="${styles.Label}">Commands</ark-command-label>
              <ark-command-control class="${styles.Control}">
                ${icon(Search)}
                <ark-command-input><input class="${styles.Input}" placeholder="Type a command or search..." /></ark-command-input>
              </ark-command-control>
              <ark-command-list class="${styles.List}">
                ${commands.map((command) => item(command)).join('')}
              </ark-command-list>
              <ark-command-empty class="${styles.Empty}">No commands found</ark-command-empty>
            </ark-command>
            <div class="${styles.Footer}">
              ${hints.map((entry) => hint(entry)).join('')}
            </div>
          </template>
        </ark-dialog-content>
      </ark-dialog-positioner>
    </ark-dialog>
  </div>`

  const dialog = root.querySelector('ark-dialog')!
  const output = root.querySelector('output')!

  const setOpen = (open: boolean) => dialog.setAttribute('open', String(open))

  createHotkey('mod+K', () => setOpen(dialog.getAttribute('open') !== 'true'))

  dialog.addEventListener('openchange', (event) => setOpen(event.detail.open))

  dialog.addEventListener(
    'itemselect',
    (event) => {
      output.textContent = `Ran: ${(event as CommandEventMap['itemselect']).detail.itemValue}`
      setOpen(false)
    },
    { capture: true },
  )
}
