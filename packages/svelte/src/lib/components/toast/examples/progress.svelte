<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { Toast, Toaster, createToaster } from '@ark-ui/svelte/toast'
  import { Link, X } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/toast.module.css'

  const toaster = createToaster({
    placement: 'bottom-end',
    overlap: true,
    gap: 16,
  })

  const copyInviteLink = () =>
    toaster.create({
      title: 'Invite link copied',
      description: 'Anyone with the link can join the workspace.',
      duration: 6000,
    })
</script>

<div>
  <button type="button" class={button.Root} onclick={copyInviteLink}><Link /> Copy invite link</button>

  <Portal>
    <Toaster {toaster}>
      {#snippet children(toast)}
        <Toast.Root class={styles.Root}>
          <Toast.Title class={styles.Title}>{toast().title}</Toast.Title>
          <Toast.Description class={styles.Description}>{toast().description}</Toast.Description>
          <Toast.CloseTrigger class={styles.CloseTrigger}>
            <X />
          </Toast.CloseTrigger>
          <div class={styles.Progress}>
            <div class={styles.ProgressBar}></div>
          </div>
        </Toast.Root>
      {/snippet}
    </Toaster>
  </Portal>
</div>
