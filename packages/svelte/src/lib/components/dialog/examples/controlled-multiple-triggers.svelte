<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'
  import { Portal } from '@ark-ui/svelte/portal'
  import { XIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/dialog.module.css'

  const users = [
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
    { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
  ]

  let open = $state(false)
  let triggerValue = $state<string | null>(null)
  const activeUser = $derived(users.find((user) => user.id === triggerValue))
</script>

<Dialog.Root
  {open}
  onOpenChange={(e) => (open = e.open)}
  {triggerValue}
  onTriggerValueChange={(e) => (triggerValue = e.value)}
>
  <div class={button.Group}>
    {#each users as user (user.id)}
      <Dialog.Trigger value={user.id} class={button.Root}>Edit {user.name}</Dialog.Trigger>
    {/each}
  </div>
  <button
    type="button"
    class={button.Root}
    onclick={() => {
      triggerValue = '3'
      open = true
    }}
  >
    Open Carol from code
  </button>
  <Portal>
    <Dialog.Backdrop class={styles.Backdrop} />
    <Dialog.Positioner class={styles.Positioner}>
      <Dialog.Content class={styles.Content}>
        <Dialog.Title class={styles.Title}>{activeUser?.name}</Dialog.Title>
        <Dialog.Description class={styles.Description}>{activeUser?.email}</Dialog.Description>
        <Dialog.CloseTrigger class={styles.CloseTrigger}>
          <XIcon />
        </Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal>
</Dialog.Root>
