import { createElement, Bold, Italic, Link, Underline } from 'lucide'

import '@ark-ui/web/toolbar'

import styles from 'styles/toolbar.module.css'

const icon = (node: typeof Bold) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const formats = [
  { value: 'bold', label: 'Bold', icon: Bold },
  { value: 'italic', label: 'Italic', icon: Italic },
  { value: 'underline', label: 'Underline', icon: Underline },
]

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" aria-label="Formatting">
      ${formats
        .map(
          (format) =>
            `<ark-toolbar-item value="${format.value}"><button class="${styles.Item}" aria-label="${format.label}" aria-pressed="${format.value === 'bold'}">${icon(format.icon)}</button></ark-toolbar-item>`,
        )
        .join('')}
      <ark-toolbar-separator class="${styles.Separator}"></ark-toolbar-separator>
      <ark-toolbar-item value="link"><button class="${styles.Item}">${icon(Link)} Insert link</button></ark-toolbar-item>
    </ark-toolbar>
    <p class="${styles.Preview}" data-format="bold">The quarterly report is ready for review.</p>`

  const preview = host.querySelector('p')!
  const buttons = Array.from(host.querySelectorAll<HTMLButtonElement>('button[aria-pressed]'))

  for (const button of buttons) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'))
      preview.dataset.format = buttons
        .filter((b) => b.getAttribute('aria-pressed') === 'true')
        .map((b) => b.closest('ark-toolbar-item')!.getAttribute('value'))
        .join(' ')
    })
  }
  root.replaceChildren(host)
}
