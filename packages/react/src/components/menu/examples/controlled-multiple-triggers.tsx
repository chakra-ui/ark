import { Menu } from '@ark-ui/react/menu'
import { Portal } from '@ark-ui/react/portal'
import { EllipsisVerticalIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const messages = [
  { id: '1', sender: 'Alice Johnson', preview: 'Can you review the latest PR?' },
  { id: '2', sender: 'Bob Smith', preview: 'Meeting notes are attached.' },
  { id: '3', sender: 'Carol Davis', preview: 'The deploy finished successfully!' },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = useState(false)
  const [triggerValue, setTriggerValue] = useState<string | null>(null)
  const activeMessage = messages.find((message) => message.id === triggerValue)

  return (
    <Menu.Root
      positioning={{ placement: 'right-start' }}
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div className={styles.MessageList}>
        {messages.map((message) => (
          <div key={message.id} className={styles.MessageItem}>
            <div className={styles.MessageContent}>
              <div className={styles.MessageSender}>{message.sender}</div>
              <div className={styles.MessagePreview}>{message.preview}</div>
            </div>
            <Menu.Trigger
              value={message.id}
              className={styles.MessageAction}
              aria-label={`Actions for ${message.sender}`}
            >
              <EllipsisVerticalIcon />
            </Menu.Trigger>
          </div>
        ))}
      </div>
      <button
        type="button"
        className={button.Root}
        onClick={() => {
          setTriggerValue('2')
          setOpen(true)
        }}
      >
        Open Bob's actions
      </button>
      <Portal>
        <Menu.Positioner className={styles.Positioner}>
          <Menu.Content className={styles.Content}>
            <Menu.List className={styles.List}>
              <Menu.ItemGroup>
                <Menu.ItemGroupLabel className={styles.ItemGroupLabel}>{activeMessage?.sender}</Menu.ItemGroupLabel>
                <Menu.Item className={styles.Item} value="reply">
                  Reply
                </Menu.Item>
                <Menu.Item className={styles.Item} value="archive">
                  Archive
                </Menu.Item>
                <Menu.Item className={styles.Item} value="delete">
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
