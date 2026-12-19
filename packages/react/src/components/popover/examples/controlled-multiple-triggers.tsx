import { Popover } from '@ark-ui/react/popover'
import { Portal } from '@ark-ui/react/portal'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { id: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { id: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { id: 'archive', label: 'Archive', detail: 'Move this item to the archive.' },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = useState(false)
  const [triggerValue, setTriggerValue] = useState<string | null>(null)
  const activeItem = items.find((item) => item.id === triggerValue)

  return (
    <Popover.Root
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div className={button.Group}>
        {items.map((item) => (
          <Popover.Trigger key={item.id} value={item.id} className={button.Root}>
            {item.label}
          </Popover.Trigger>
        ))}
        <button
          type="button"
          className={button.Root}
          onClick={() => {
            setTriggerValue('archive')
            setOpen(true)
          }}
        >
          Open Archive from code
        </button>
      </div>
      <Portal>
        <Popover.Positioner className={styles.Positioner}>
          <Popover.Content className={styles.Content}>
            <Popover.Title className={styles.Title}>{activeItem?.label}</Popover.Title>
            <Popover.Description className={styles.Description}>{activeItem?.detail}</Popover.Description>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  )
}
