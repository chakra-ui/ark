<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { Portal } from '@ark-ui/svelte/portal'
  import { EllipsisVerticalIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/menu.module.css'

  const messages = [
    { id: '1', sender: 'Alice Johnson', preview: 'Can you review the latest PR?' },
    { id: '2', sender: 'Bob Smith', preview: 'Meeting notes are attached.' },
    { id: '3', sender: 'Carol Davis', preview: 'The deploy finished successfully!' },
  ]

  let open = $state(false)
  let triggerValue = $state<string | null>(null)
  const activeMessage = $derived(messages.find((message) => message.id === triggerValue))
</script>

<Menu.Root
  positioning={{ placement: 'right-start' }}
  {open}
  onOpenChange={(e) => (open = e.open)}
  {triggerValue}
  onTriggerValueChange={(e) => (triggerValue = e.value)}
>
  <div class={styles.MessageList}>
    {#each messages as message (message.id)}
      <div class={styles.MessageItem}>
        <div class={styles.MessageContent}>
          <div class={styles.MessageSender}>{message.sender}</div>
          <div class={styles.MessagePreview}>{message.preview}</div>
        </div>
        <Menu.Trigger value={message.id} class={styles.MessageAction} aria-label={`Actions for ${message.sender}`}>
          <EllipsisVerticalIcon />
        </Menu.Trigger>
      </div>
    {/each}
  </div>
  <button
    type="button"
    class={button.Root}
    onclick={() => {
      triggerValue = '2'
      open = true
    }}
  >
    Open Bob's actions
  </button>
  <Portal>
    <Menu.Positioner class={styles.Positioner}>
      <Menu.Content class={styles.Content}>
        <Menu.List class={styles.List}>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel class={styles.ItemGroupLabel}>{activeMessage?.sender}</Menu.ItemGroupLabel>
            <Menu.Item class={styles.Item} value="reply">Reply</Menu.Item>
            <Menu.Item class={styles.Item} value="archive">Archive</Menu.Item>
            <Menu.Item class={styles.Item} value="delete">Delete</Menu.Item>
          </Menu.ItemGroup>
        </Menu.List>
      </Menu.Content>
    </Menu.Positioner>
  </Portal>
</Menu.Root>
