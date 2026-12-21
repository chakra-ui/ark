import { createElement, Bold, Italic, Redo2, Undo2 } from 'lucide'

import '@ark-ui/web/toolbar'

import styles from 'styles/toolbar.module.css'

const icon = (node: typeof Bold) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const versions = ['Draft', 'Draft with intro', 'Draft with intro and summary']
const last = versions.length - 1

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" aria-label="Editor">
      <ark-toolbar-group class="${styles.Group}" value="history" aria-label="History">
        <ark-toolbar-item value="undo"><button class="${styles.Item}" aria-label="Undo">${icon(Undo2)}</button></ark-toolbar-item>
        <ark-toolbar-item value="redo" disabled><button class="${styles.Item}" aria-label="Redo">${icon(Redo2)}</button></ark-toolbar-item>
      </ark-toolbar-group>
      <ark-toolbar-separator class="${styles.Separator}"></ark-toolbar-separator>
      <ark-toolbar-group class="${styles.Group}" value="style" aria-label="Text style">
        <ark-toolbar-item value="bold"><button class="${styles.Item}" aria-label="Bold" aria-pressed="false">${icon(Bold)}</button></ark-toolbar-item>
        <ark-toolbar-item value="italic"><button class="${styles.Item}" aria-label="Italic" aria-pressed="false">${icon(Italic)}</button></ark-toolbar-item>
      </ark-toolbar-group>
      <ark-toolbar-separator class="${styles.Separator}"></ark-toolbar-separator>
      <ark-toolbar-link value="shortcuts"><a class="${styles.Item}" href="#shortcuts">Shortcuts</a></ark-toolbar-link>
    </ark-toolbar>
    <p class="${styles.Preview}">${versions[last]}</p>`

  const toolbar = host.querySelector('ark-toolbar')!
  const preview = host.querySelector('p')!
  const undo = host.querySelector('ark-toolbar-item[value=undo]')!
  const redo = host.querySelector('ark-toolbar-item[value=redo]')!
  const styleButtons = Array.from(host.querySelectorAll<HTMLButtonElement>('button[aria-pressed]'))
  let index = last

  const go = (next: number) => {
    if (next < 0 || next > last) return
    index = next
    preview.textContent = versions[index]
    undo.toggleAttribute('disabled', index === 0)
    redo.toggleAttribute('disabled', index === last)
    toolbar.render()
  }

  undo.addEventListener('click', () => go(index - 1))
  redo.addEventListener('click', () => go(index + 1))

  for (const button of styleButtons) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'))
      preview.dataset.format = styleButtons
        .filter((b) => b.getAttribute('aria-pressed') === 'true')
        .map((b) => b.closest('ark-toolbar-item')!.getAttribute('value'))
        .join(' ')
    })
  }
  root.replaceChildren(host)
}
