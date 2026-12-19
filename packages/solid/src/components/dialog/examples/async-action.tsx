import { Dialog } from '@ark-ui/solid/dialog'
import { Show, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const revokeKey = (fail: boolean) =>
  new Promise<void>((resolve, reject) => {
    setTimeout(() => (fail ? reject(new Error('Network error')) : resolve()), 1000)
  })

export const AsyncAction = () => {
  const [open, setOpen] = createSignal(false)
  const [pending, setPending] = createSignal(false)
  const [error, setError] = createSignal<string | null>(null)
  const [revoked, setRevoked] = createSignal(false)
  const [failRequest, setFailRequest] = createSignal(false)

  const handleRevoke = async () => {
    setPending(true)
    setError(null)
    try {
      await revokeKey(failRequest())
      setRevoked(true)
      setOpen(false)
    } catch {
      setError("Couldn't revoke the key. Check your connection and try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div class="stack">
      <output>sk-live-…4f2a: {revoked() ? 'revoked' : 'active'}</output>
      <label class="hstack">
        <input
          type="checkbox"
          checked={failRequest()}
          onChange={(event) => setFailRequest(event.currentTarget.checked)}
        />
        Simulate a network error
      </label>
      <Dialog.Root
        role="alertdialog"
        open={open()}
        onOpenChange={(details) => {
          if (pending()) return
          setOpen(details.open)
          setError(null)
        }}
      >
        <Dialog.Trigger class={button.Root} disabled={revoked()}>
          Revoke API key
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop class={styles.Backdrop} />
          <Dialog.Positioner class={styles.Positioner}>
            <Dialog.Content class={styles.Content} aria-busy={pending() ? 'true' : 'false'}>
              <Dialog.Title class={styles.Title}>Revoke this API key?</Dialog.Title>
              <Dialog.Description class={styles.Description}>
                Apps using sk-live-…4f2a will stop working right away.
              </Dialog.Description>
              <Show when={error()}>
                <p role="alert" class={styles.Description}>
                  {error()}
                </p>
              </Show>
              <div class={styles.Actions}>
                <Dialog.CloseTrigger class={button.Root} disabled={pending()}>
                  Cancel
                </Dialog.CloseTrigger>
                <button
                  type="button"
                  class={button.Root}
                  data-variant="solid"
                  disabled={pending()}
                  onClick={handleRevoke}
                >
                  {pending() ? 'Revoking…' : 'Revoke key'}
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </div>
  )
}
