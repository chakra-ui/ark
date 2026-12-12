import '@ark-ui/web/editable'

import styles from 'styles/editable.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-editable value="Hello World">
    <div class="${styles.Root}">
      <span class="${styles.Label}">Title</span>
      <div class="${styles.Area}">
        <ark-editable-input><input class="${styles.Input}" aria-label="Title" placeholder="Enter text..." /></ark-editable-input>
        <ark-editable-preview class="${styles.Preview}">Hello World</ark-editable-preview>
      </div>
    </div>
  </ark-editable>`

  const el = root.querySelector('ark-editable')!
  const preview = root.querySelector('ark-editable-preview')!
  el.addEventListener('commit', (event) => {
    el.setAttribute('value', event.detail.text)
    preview.textContent = event.detail.text || 'Enter text...'
  })
}
