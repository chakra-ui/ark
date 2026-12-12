import '@ark-ui/web/editable'

import styles from 'styles/editable.module.css'

const text = 'Ark UI is a headless component library for building reusable, scalable design systems.'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-editable value="${text}" activation-mode="dblclick">
    <div class="${styles.Root}">
      <span class="${styles.Label}">Description</span>
      <div class="${styles.Area}">
        <ark-editable-input>
          <textarea class="${styles.Textarea}" aria-label="Description" placeholder="Enter a description..."></textarea>
        </ark-editable-input>
        <ark-editable-preview><span class="${styles.Textarea}">${text}</span></ark-editable-preview>
      </div>
      <div class="${styles.HelperText}">Press Cmd + Enter to save</div>
    </div>
  </ark-editable>`

  const el = root.querySelector('ark-editable')!
  const preview = root.querySelector('ark-editable-preview span')!
  el.addEventListener('commit', (event) => {
    el.setAttribute('value', event.detail.text)
    preview.textContent = event.detail.text || 'Enter a description...'
  })
}
