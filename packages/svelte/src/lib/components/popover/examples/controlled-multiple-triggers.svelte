<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/popover.module.css'

  const items = [
    { id: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
    { id: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
    { id: 'archive', label: 'Archive', detail: 'Move this item to the archive.' },
  ]

  let open = $state(false)
  let triggerValue = $state<string | null>(null)
  const activeItem = $derived(items.find((item) => item.id === triggerValue))
</script>

<Popover.Root
  {open}
  onOpenChange={(e) => (open = e.open)}
  {triggerValue}
  onTriggerValueChange={(e) => (triggerValue = e.value)}
>
  <div class={button.Group}>
    {#each items as item (item.id)}
      <Popover.Trigger value={item.id} class={button.Root}>{item.label}</Popover.Trigger>
    {/each}
    <button
      type="button"
      class={button.Root}
      onclick={() => {
        triggerValue = 'archive'
        open = true
      }}
    >
      Open Archive from code
    </button>
  </div>
  <Portal>
    <Popover.Positioner class={styles.Positioner}>
      <Popover.Content class={styles.Content}>
        <Popover.Title class={styles.Title}>{activeItem?.label}</Popover.Title>
        <Popover.Description class={styles.Description}>{activeItem?.detail}</Popover.Description>
      </Popover.Content>
    </Popover.Positioner>
  </Portal>
</Popover.Root>
