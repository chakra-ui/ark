import { Dialog } from '@ark-ui/react/dialog'
import { Field } from '@ark-ui/react/field'
import { Portal } from '@ark-ui/react/portal'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'
import field from 'styles/field.module.css'

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export const WithForm = () => {
  const [open, setOpen] = useState(false)
  const [invited, setInvited] = useState<string[]>([])
  const [invalid, setInvalid] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')?.toString().trim() ?? ''
    if (!isEmail(email)) {
      setInvalid(true)
      return
    }
    setInvited((prev) => [...prev, email])
    setOpen(false)
  }

  return (
    <div className="stack">
      <output>Invited: {invited.length ? invited.join(', ') : 'nobody yet'}</output>
      <Dialog.Root
        open={open}
        onOpenChange={(details) => {
          setOpen(details.open)
          setInvalid(false)
        }}
      >
        <Dialog.Trigger className={button.Root}>Invite teammate</Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop className={styles.Backdrop} />
          <Dialog.Positioner className={styles.Positioner}>
            <Dialog.Content className={styles.Content}>
              <form noValidate onSubmit={handleSubmit}>
                <Dialog.Title className={styles.Title}>Invite a teammate</Dialog.Title>
                <Dialog.Description className={styles.Description}>
                  They'll get an email with a link to join the workspace.
                </Dialog.Description>
                <div className={styles.Body}>
                  <Field.Root className={field.Root} invalid={invalid}>
                    <Field.Label className={field.Label}>Email</Field.Label>
                    <Field.Input
                      className={field.Input}
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      onChange={() => setInvalid(false)}
                    />
                    <Field.ErrorText className={field.ErrorText}>Enter a valid email address.</Field.ErrorText>
                  </Field.Root>
                </div>
                <div className={styles.Actions}>
                  <Dialog.CloseTrigger className={button.Root}>Cancel</Dialog.CloseTrigger>
                  <button type="submit" className={button.Root} data-variant="solid">
                    Send invite
                  </button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </div>
  )
}
