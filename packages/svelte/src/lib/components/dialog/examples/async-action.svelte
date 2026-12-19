<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/dialog.module.css'

  const revokeKey = (fail: boolean) =>
    new Promise<void>((resolve, reject) => {
      setTimeout(() => (fail ? reject(new Error('Network error')) : resolve()), 1000)
    })

  let open = $state(false)
  let pending = $state(false)
  let error = $state<string | null>(null)
  let revoked = $state(false)
  let failRequest = $state(false)

  const handleRevoke = async () => {
    pending = true
    error = null
    try {
      await revokeKey(failRequest)
      revoked = true
      open = false
    } catch {
      error = "Couldn't revoke the key. Check your connection and try again."
    } finally {
      pending = false
    }
  }
</script>

<div class="stack">
  <output>sk-live-…4f2a: {revoked ? 'revoked' : 'active'}</output>
  <label class="hstack">
    <input type="checkbox" bind:checked={failRequest} />
    Simulate a network error
  </label>
  <Dialog.Root
    role="alertdialog"
    {open}
    dismissable={!pending}
    onOpenChange={(details) => {
      if (pending) return
      open = details.open
      error = null
    }}
  >
    <Dialog.Trigger class={button.Root} disabled={revoked}>Revoke API key</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop class={styles.Backdrop} />
      <Dialog.Positioner class={styles.Positioner}>
        <Dialog.Content class={styles.Content} aria-busy={pending}>
          <Dialog.Title class={styles.Title}>Revoke this API key?</Dialog.Title>
          <Dialog.Description class={styles.Description}>
            Apps using sk-live-…4f2a will stop working right away.
          </Dialog.Description>
          {#if error}
            <p role="alert" class={styles.Description}>{error}</p>
          {/if}
          <div class={styles.Actions}>
            <Dialog.CloseTrigger class={button.Root} disabled={pending}>Cancel</Dialog.CloseTrigger>
            <button type="button" class={button.Root} data-variant="solid" disabled={pending} onclick={handleRevoke}>
              {pending ? 'Revoking…' : 'Revoke key'}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
</div>
