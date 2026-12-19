<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'
  import { Field } from '@ark-ui/svelte/field'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/dialog.module.css'
  import field from 'styles/field.module.css'

  const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  let open = $state(false)
  let invited = $state<string[]>([])
  let invalid = $state(false)

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')?.toString().trim() ?? ''
    if (!isEmail(email)) {
      invalid = true
      return
    }
    invited = [...invited, email]
    open = false
  }
</script>

<div class="stack">
  <output>Invited: {invited.length ? invited.join(', ') : 'nobody yet'}</output>
  <Dialog.Root
    {open}
    onOpenChange={(details) => {
      open = details.open
      invalid = false
    }}
  >
    <Dialog.Trigger class={button.Root}>Invite teammate</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop class={styles.Backdrop} />
      <Dialog.Positioner class={styles.Positioner}>
        <Dialog.Content class={styles.Content}>
          <form novalidate onsubmit={handleSubmit}>
            <Dialog.Title class={styles.Title}>Invite a teammate</Dialog.Title>
            <Dialog.Description class={styles.Description}>
              They'll get an email with a link to join the workspace.
            </Dialog.Description>
            <div class={styles.Body}>
              <Field.Root class={field.Root} {invalid}>
                <Field.Label class={field.Label}>Email</Field.Label>
                <Field.Input
                  class={field.Input}
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  oninput={() => (invalid = false)}
                />
                <Field.ErrorText class={field.ErrorText}>Enter a valid email address.</Field.ErrorText>
              </Field.Root>
            </div>
            <div class={styles.Actions}>
              <Dialog.CloseTrigger class={button.Root}>Cancel</Dialog.CloseTrigger>
              <button type="submit" class={button.Root} data-variant="solid">Send invite</button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
</div>
