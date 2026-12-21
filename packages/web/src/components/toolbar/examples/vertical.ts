import { createElement, Eraser, MousePointer2, Pen, Square } from 'lucide'

import '@ark-ui/web/toolbar'

import styles from 'styles/toolbar.module.css'

const tools = [
  { value: 'select', label: 'Select', icon: MousePointer2 },
  { value: 'pen', label: 'Pen', icon: Pen },
  { value: 'shape', label: 'Shape', icon: Square },
  { value: 'eraser', label: 'Eraser', icon: Eraser },
]

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Canvas
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" orientation="vertical" aria-label="Drawing tools">
      ${tools
        .map(
          (tool) =>
            `<ark-toolbar-item value="${tool.value}"><button class="${styles.Item}" aria-label="${tool.label}" aria-pressed="${tool.value === 'select'}">${createElement(tool.icon, { 'aria-hidden': 'true' }).outerHTML}</button></ark-toolbar-item>`,
        )
        .join('')}
    </ark-toolbar>
    <p class="${styles.Preview}">Tool: Select</p>`

  const preview = host.querySelector('p')!
  const buttons = Array.from(host.querySelectorAll<HTMLButtonElement>('button'))

  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const b of buttons) b.setAttribute('aria-pressed', String(b === button))
      preview.textContent = `Tool: ${button.getAttribute('aria-label')}`
    })
  }
  root.replaceChildren(host)
}
