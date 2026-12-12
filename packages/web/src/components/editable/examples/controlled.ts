import '@ark-ui/web/editable'

import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <ark-editable value="Hello World">
      <div class="${styles.Root}">
        <span class="${styles.Label}">Title</span>
        <div class="${styles.Area}">
          <ark-editable-input><input class="${styles.Input}" aria-label="Title" placeholder="Enter text..." /></ark-editable-input>
          <ark-editable-preview class="${styles.Preview}">Hello World</ark-editable-preview>
        </div>
      </div>
    </ark-editable>
    <button type="button" class="${button.Root}" data-action="start">Start editing</button>
  </div>`

  const el = root.querySelector('ark-editable')!
  const preview = root.querySelector('ark-editable-preview')!
  const start = root.querySelector<HTMLButtonElement>('[data-action=start]')!

  start.addEventListener('click', () => {
    el.setAttribute('editing-value', '')
    start.disabled = true
  })
  el.addEventListener('editingvaluechange', (event) => {
    const { editingValue } = event.detail
    if (editingValue === null) el.removeAttribute('editing-value')
    else el.setAttribute('editing-value', editingValue)
    start.disabled = editingValue !== null
  })
  el.addEventListener('commit', (event) => {
    el.setAttribute('value', event.detail.text)
    preview.textContent = event.detail.text || 'Enter text...'
  })
}
