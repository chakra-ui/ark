import { Dialog } from '@ark-ui/react/dialog'
import { Portal } from '@ark-ui/react/portal'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const revokeKey = (fail: boolean) =>
  new Promise<void>((resolve, reject) => {
    setTimeout(() => (fail ? reject(new Error('Network error')) : resolve()), 1000)
  })

export const AsyncAction = () => {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [revoked, setRevoked] = useState(false)
  const [failRequest, setFailRequest] = useState(false)

  const handleRevoke = async () => {
    setPending(true)
    setError(null)
    try {
      await revokeKey(failRequest)
      setRevoked(true)
      setOpen(false)
    } catch {
      setError("Couldn't revoke the key. Check your connection and try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="stack">
      <output>sk-live-…4f2a: {revoked ? 'revoked' : 'active'}</output>
      <label className="hstack">
        <input type="checkbox" checked={failRequest} onChange={(event) => setFailRequest(event.target.checked)} />
        Simulate a network error
      </label>
      <Dialog.Root
        role="alertdialog"
        open={open}
        onOpenChange={(details) => {
          if (pending) return
          setOpen(details.open)
          setError(null)
        }}
      >
        <Dialog.Trigger className={button.Root} disabled={revoked}>
          Revoke API key
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop className={styles.Backdrop} />
          <Dialog.Positioner className={styles.Positioner}>
            <Dialog.Content className={styles.Content} aria-busy={pending}>
              <Dialog.Title className={styles.Title}>Revoke this API key?</Dialog.Title>
              <Dialog.Description className={styles.Description}>
                Apps using sk-live-…4f2a will stop working right away.
              </Dialog.Description>
              {error && (
                <p role="alert" className={styles.Description}>
                  {error}
                </p>
              )}
              <div className={styles.Actions}>
                <Dialog.CloseTrigger className={button.Root} disabled={pending}>
                  Cancel
                </Dialog.CloseTrigger>
                <button
                  type="button"
                  className={button.Root}
                  data-variant="solid"
                  disabled={pending}
                  onClick={handleRevoke}
                >
                  {pending ? 'Revoking…' : 'Revoke key'}
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </div>
  )
}
