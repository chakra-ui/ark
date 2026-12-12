import { createElement, Check, X, Pencil } from 'lucide'

import '@ark-ui/web/editable'

import styles from 'styles/editable.module.css'

const icon = (node: typeof Pencil) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-editable value="Click edit to start">
    <div class="${styles.Root}">
      <span class="${styles.Label}">Title</span>
      <div class="${styles.Area}">
        <ark-editable-input><input class="${styles.Input}" aria-label="Title" /></ark-editable-input>
        <ark-editable-preview class="${styles.Preview}">Click edit to start</ark-editable-preview>
      </div>
      <div class="${styles.Control}">
        <button class="${styles.SubmitTrigger}" data-action="commit" aria-label="Save" hidden>${icon(Check)}</button>
        <button class="${styles.CancelTrigger}" data-action="cancel" aria-label="Cancel" hidden>${icon(X)}</button>
        <button class="${styles.EditTrigger}" data-action="edit" aria-label="Edit">${icon(Pencil)}</button>
      </div>
    </div>
  </ark-editable>`

  const el = root.querySelector('ark-editable')!
  const preview = root.querySelector('ark-editable-preview')!
  const control = root.querySelector<HTMLElement>(`.${styles.Control}`)!
  const button = (action: string) => control.querySelector<HTMLButtonElement>(`[data-action=${action}]`)!

  button('edit').addEventListener('click', () => el.edit())
  button('commit').addEventListener('click', () => el.commit())
  button('cancel').addEventListener('click', () => el.cancel())

  el.addEventListener('interactoutside', (event) => {
    if (event.detail.target instanceof Node && control.contains(event.detail.target)) event.detail.preventDefault()
  })
  el.addEventListener('editingvaluechange', (event) => {
    const editing = event.detail.editingValue !== null
    button('edit').hidden = editing
    button('commit').hidden = !editing
    button('cancel').hidden = !editing
  })
  el.addEventListener('commit', (event) => {
    el.setAttribute('value', event.detail.text)
    preview.textContent = event.detail.text
  })
}
