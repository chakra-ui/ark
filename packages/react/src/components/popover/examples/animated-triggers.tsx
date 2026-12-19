import { Popover } from '@ark-ui/react/popover'
import { Portal } from '@ark-ui/react/portal'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { value: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { value: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { value: 'archive', label: 'Archive', detail: 'Move this item to the archive. You can restore it at any time.' },
]

export const AnimatedTriggers = () => (
  <Popover.Root>
    <div className={button.Group}>
      {items.map((item) => (
        <Popover.Trigger key={item.value} value={item.value} className={button.Root}>
          {item.label}
        </Popover.Trigger>
      ))}
    </div>
    <Portal>
      <Popover.Positioner className={styles.AnimatedPositioner}>
        <Popover.Viewport className={styles.Viewport}>
          {items.map((item) => (
            <Popover.Content key={item.value} value={item.value} className={styles.ViewportContent}>
              <Popover.Title className={styles.Title}>{item.label}</Popover.Title>
              <Popover.Description className={styles.Description}>{item.detail}</Popover.Description>
            </Popover.Content>
          ))}
        </Popover.Viewport>
      </Popover.Positioner>
    </Portal>
  </Popover.Root>
)
