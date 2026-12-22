import { createSessionStorage } from '@ark-ui/web/storage'

import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/storage.module.css'

const draftStorage = createSessionStorage({ key: 'ark-demo:reply-draft', defaultValue: '' })

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Draft}">
      <label class="${field.Label}" for="reply-draft">Reply</label>
      <textarea id="reply-draft" class="${field.Textarea}" rows="4" placeholder="Write a reply…"></textarea>
      <div class="${styles.Actions}">
        <span></span>
        <button class="${button.Root}">Discard draft</button>
      </div>
    </div>`

  const textarea = root.querySelector('textarea')!
  const status = root.querySelector(`.${styles.Actions} span`)!
  const discard = root.querySelector<HTMLButtonElement>(`.${styles.Actions} button`)!

  const render = (draft: string) => {
    if (textarea.value !== draft) textarea.value = draft
    status.textContent = draft ? 'Draft saved for this tab' : 'Type, then reload: the draft stays'
    discard.disabled = !draft
  }

  textarea.addEventListener('input', () => draftStorage.set(textarea.value))
  discard.addEventListener('click', () => draftStorage.remove())

  render(draftStorage.get())
  const unsubscribe = draftStorage.subscribe((draft) => {
    if (!root.isConnected) return unsubscribe()
    render(draft)
  })
}
