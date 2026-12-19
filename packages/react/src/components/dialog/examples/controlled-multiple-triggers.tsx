import { Dialog } from '@ark-ui/react/dialog'
import { Portal } from '@ark-ui/react/portal'
import { XIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = useState(false)
  const [triggerValue, setTriggerValue] = useState<string | null>(null)
  const activeUser = users.find((user) => user.id === triggerValue)

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div className={button.Group}>
        {users.map((user) => (
          <Dialog.Trigger key={user.id} value={user.id} className={button.Root}>
            Edit {user.name}
          </Dialog.Trigger>
        ))}
      </div>
      <button
        type="button"
        className={button.Root}
        onClick={() => {
          setTriggerValue('3')
          setOpen(true)
        }}
      >
        Open Carol from code
      </button>
      <Portal>
        <Dialog.Backdrop className={styles.Backdrop} />
        <Dialog.Positioner className={styles.Positioner}>
          <Dialog.Content className={styles.Content}>
            <Dialog.Title className={styles.Title}>{activeUser?.name}</Dialog.Title>
            <Dialog.Description className={styles.Description}>{activeUser?.email}</Dialog.Description>
            <Dialog.CloseTrigger className={styles.CloseTrigger}>
              <XIcon />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
