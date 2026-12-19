import { Dialog } from '@ark-ui/solid/dialog'
import { Field } from '@ark-ui/solid/field'
import { createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'
import field from 'styles/field.module.css'

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export const WithForm = () => {
  const [open, setOpen] = createSignal(false)
  const [invited, setInvited] = createSignal<string[]>([])
  const [invalid, setInvalid] = createSignal(false)

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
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
    <div class="stack">
      <output>Invited: {invited().length ? invited().join(', ') : 'nobody yet'}</output>
      <Dialog.Root
        open={open()}
        onOpenChange={(details) => {
          setOpen(details.open)
          setInvalid(false)
        }}
      >
        <Dialog.Trigger class={button.Root}>Invite teammate</Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop class={styles.Backdrop} />
          <Dialog.Positioner class={styles.Positioner}>
            <Dialog.Content class={styles.Content}>
              <form novalidate onSubmit={handleSubmit}>
                <Dialog.Title class={styles.Title}>Invite a teammate</Dialog.Title>
                <Dialog.Description class={styles.Description}>
                  They'll get an email with a link to join the workspace.
                </Dialog.Description>
                <div class={styles.Body}>
                  <Field.Root class={field.Root} invalid={invalid()}>
                    <Field.Label class={field.Label}>Email</Field.Label>
                    <Field.Input
                      class={field.Input}
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      onInput={() => setInvalid(false)}
                    />
                    <Field.ErrorText class={field.ErrorText}>Enter a valid email address.</Field.ErrorText>
                  </Field.Root>
                </div>
                <div class={styles.Actions}>
                  <Dialog.CloseTrigger class={button.Root}>Cancel</Dialog.CloseTrigger>
                  <button type="submit" class={button.Root} data-variant="solid">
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
