import { createElement, File, Search } from 'lucide'

import '@ark-ui/web/command'
import '@ark-ui/web/highlight'

import styles from 'styles/command.module.css'

const files = [
  'src/components/button.tsx',
  'src/components/date-range-picker.tsx',
  'src/hooks/use-debounce.ts',
  'src/hooks/use-media-query.ts',
  'src/pages/settings/billing.tsx',
  'src/pages/settings/profile.tsx',
  'src/lib/format-currency.ts',
]

const icon = (node: typeof Search) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const item = (path: string) => /* html */ `
  <ark-command-item class="${styles.Item}" value="${path}">
    <span class="${styles.ItemStart}">
      ${icon(File)}
      <ark-command-item-text class="${styles.ItemText}"><ark-highlight-fuzzy text="${path}" query=""></ark-highlight-fuzzy></ark-command-item-text>
    </span>
  </ark-command-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <output>Opened: nothing yet</output>
    <ark-command class="${styles.Root}">
      <ark-command-label class="${styles.Label}">Go to file</ark-command-label>
      <ark-command-control class="${styles.Control}">
        ${icon(Search)}
        <ark-command-input><input class="${styles.Input}" placeholder="Search files, like btn or setbil..." /></ark-command-input>
      </ark-command-control>
      <ark-command-list class="${styles.List}">${files.map(item).join('')}</ark-command-list>
      <ark-command-empty class="${styles.Empty}">No files found</ark-command-empty>
    </ark-command>
  </div>`

  const command = root.querySelector('ark-command')!
  const output = root.querySelector('output')!

  command.addEventListener('inputvaluechange', (event) => {
    for (const highlight of root.querySelectorAll('ark-highlight-fuzzy')) {
      highlight.setAttribute('query', event.detail.inputValue)
    }
  })
  command.addEventListener('itemselect', (event) => {
    output.textContent = `Opened: ${event.detail.itemValue}`
  })
}
