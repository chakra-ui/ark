import { createElement, AlignCenter, AlignLeft, AlignRight, Bold, Italic } from 'lucide'

import '@ark-ui/web/toggle-group'
import '@ark-ui/web/toolbar'

import styles from 'styles/toolbar.module.css'

const icon = (node: typeof Bold) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

interface Item {
  value: string
  label: string
  icon: typeof Bold
}

const formats: Item[] = [
  { value: 'bold', label: 'Bold', icon: Bold },
  { value: 'italic', label: 'Italic', icon: Italic },
]

const alignments: Item[] = [
  { value: 'left', label: 'Align left', icon: AlignLeft },
  { value: 'center', label: 'Align center', icon: AlignCenter },
  { value: 'right', label: 'Align right', icon: AlignRight },
]

const item = ({ value, label, icon: node }: Item) => /* html */ `
  <ark-toolbar-item value="${value}">
    <ark-toggle-group-item value="${value}">
      <button class="${styles.Item}" aria-label="${label}">${icon(node)}</button>
    </ark-toggle-group-item>
  </ark-toolbar-item>`

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" aria-label="Formatting">
      <ark-toggle-group class="${styles.Group}" aria-label="Text style" multiple roving-focus="false" data-group="format">
        ${formats.map(item).join('')}
      </ark-toggle-group>
      <ark-toolbar-separator class="${styles.Separator}"></ark-toolbar-separator>
      <ark-toggle-group class="${styles.Group}" aria-label="Text alignment" value="left" deselectable="false" roving-focus="false" data-group="align">
        ${alignments.map(item).join('')}
      </ark-toggle-group>
    </ark-toolbar>
    <p class="${styles.Preview}" data-align="left">Meeting notes, Thursday 10:00</p>`

  const toolbar = host.querySelector('ark-toolbar')!
  const preview = host.querySelector('p')!
  const [format, align] = Array.from(host.querySelectorAll('ark-toggle-group'))

  toolbar.ready.then(() => {
    for (const group of [format, align]) group.ids = { item: (value) => toolbar.api!.getItemId(value) }
  })

  format.addEventListener('valuechange', (event) => {
    preview.dataset.format = event.detail.value.join(' ')
  })
  align.addEventListener('valuechange', (event) => {
    align.setAttribute('value', event.detail.value[0])
    preview.dataset.align = event.detail.value[0]
  })
  root.replaceChildren(host)
}
