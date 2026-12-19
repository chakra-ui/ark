import { Menu } from '@ark-ui/solid/menu'
import { EllipsisVerticalIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const messages = [
  { id: '1', sender: 'Alice Johnson', preview: 'Can you review the latest PR?' },
  { id: '2', sender: 'Bob Smith', preview: 'Meeting notes are attached.' },
  { id: '3', sender: 'Carol Davis', preview: 'The deploy finished successfully!' },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = createSignal(false)
  const [triggerValue, setTriggerValue] = createSignal<string | null>(null)
  const activeMessage = () => messages.find((message) => message.id === triggerValue())

  return (
    <Menu.Root
      positioning={{ placement: 'right-start' }}
      open={open()}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue()}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div class={styles.MessageList}>
        <For each={messages}>
          {(message) => (
            <div class={styles.MessageItem}>
              <div class={styles.MessageContent}>
                <div class={styles.MessageSender}>{message.sender}</div>
                <div class={styles.MessagePreview}>{message.preview}</div>
              </div>
              <Menu.Trigger
                value={message.id}
                class={styles.MessageAction}
                aria-label={`Actions for ${message.sender}`}
              >
                <EllipsisVerticalIcon />
              </Menu.Trigger>
            </div>
          )}
        </For>
      </div>
      <button
        type="button"
        class={button.Root}
        onClick={() => {
          setTriggerValue('2')
          setOpen(true)
        }}
      >
        Open Bob's actions
      </button>
      <Portal>
        <Menu.Positioner class={styles.Positioner}>
          <Menu.Content class={styles.Content}>
            <Menu.List class={styles.List}>
              <Menu.ItemGroup>
                <Menu.ItemGroupLabel class={styles.ItemGroupLabel}>{activeMessage()?.sender}</Menu.ItemGroupLabel>
                <Menu.Item class={styles.Item} value="reply">
                  Reply
                </Menu.Item>
                <Menu.Item class={styles.Item} value="archive">
                  Archive
                </Menu.Item>
                <Menu.Item class={styles.Item} value="delete">
                  Delete
                </Menu.Item>
              </Menu.ItemGroup>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}
