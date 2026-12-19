import '@ark-ui/web/dialog'

import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const revokeKey = (fail: boolean) =>
  new Promise<void>((resolve, reject) => {
    setTimeout(() => (fail ? reject(new Error('Network error')) : resolve()), 1000)
  })

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <output>sk-live-…4f2a: active</output>
    <label class="hstack">
      <input type="checkbox" />
      Simulate a network error
    </label>
    <ark-dialog role="alertdialog" open="false">
      <ark-dialog-trigger><button class="${button.Root}">Revoke API key</button></ark-dialog-trigger>
      <ark-dialog-backdrop class="${styles.Backdrop}"></ark-dialog-backdrop>
      <ark-dialog-positioner class="${styles.Positioner}">
        <ark-dialog-content class="${styles.Content}" aria-busy="false">
          <ark-dialog-title class="${styles.Title}">Revoke this API key?</ark-dialog-title>
          <ark-dialog-description class="${styles.Description}">Apps using sk-live-…4f2a will stop working right away.</ark-dialog-description>
          <p role="alert" class="${styles.Description}" hidden></p>
          <div class="${styles.Actions}">
            <ark-dialog-close-trigger><button class="${button.Root}">Cancel</button></ark-dialog-close-trigger>
            <button type="button" class="${button.Root}" data-variant="solid" data-action="revoke">Revoke key</button>
          </div>
        </ark-dialog-content>
      </ark-dialog-positioner>
    </ark-dialog>
  </div>`

  let pending = false
  const dialogEl = root.querySelector('ark-dialog')!
  const contentEl = root.querySelector('ark-dialog-content')!
  const output = root.querySelector('output')!
  const checkbox = root.querySelector<HTMLInputElement>('input[type="checkbox"]')!
  const errorEl = root.querySelector<HTMLParagraphElement>('p[role="alert"]')!
  const triggerButton = root.querySelector<HTMLButtonElement>('ark-dialog-trigger button')!
  const cancelButton = root.querySelector<HTMLButtonElement>('ark-dialog-close-trigger button')!
  const revokeButton = root.querySelector<HTMLButtonElement>('[data-action="revoke"]')!

  const setError = (message: string | null) => {
    errorEl.textContent = message ?? ''
    errorEl.hidden = !message
  }

  const setPending = (value: boolean) => {
    pending = value
    contentEl.setAttribute('aria-busy', String(value))
    cancelButton.disabled = value
    revokeButton.disabled = value
    revokeButton.textContent = value ? 'Revoking…' : 'Revoke key'
  }

  dialogEl.addEventListener('openchange', (event) => {
    if (pending) return
    dialogEl.setAttribute('open', String(event.detail.open))
    setError(null)
  })

  revokeButton.addEventListener('click', async () => {
    setPending(true)
    setError(null)
    try {
      await revokeKey(checkbox.checked)
      output.textContent = 'sk-live-…4f2a: revoked'
      triggerButton.disabled = true
      dialogEl.setAttribute('open', 'false')
    } catch {
      setError("Couldn't revoke the key. Check your connection and try again.")
    } finally {
      setPending(false)
    }
  })
}
