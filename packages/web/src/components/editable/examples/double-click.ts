import '@ark-ui/web/editable'

import styles from 'styles/editable.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-editable value="Double-click to edit" activation-mode="dblclick">
    <div class="${styles.Root}">
      <span class="${styles.Label}">Title</span>
      <div class="${styles.Area}">
        <ark-editable-input><input class="${styles.Input}" aria-label="Title" /></ark-editable-input>
        <ark-editable-preview class="${styles.Preview}">Double-click to edit</ark-editable-preview>
      </div>
    </div>
  </ark-editable>`

  const el = root.querySelector('ark-editable')!
  const preview = root.querySelector('ark-editable-preview')!
  el.addEventListener('commit', (event) => {
    el.setAttribute('value', event.detail.text)
    preview.textContent = event.detail.text
  })
}
