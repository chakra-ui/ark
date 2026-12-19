import { Popover } from '@ark-ui/solid/popover'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { value: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { value: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { value: 'archive', label: 'Archive', detail: 'Move this item to the archive. You can restore it at any time.' },
]

export const AnimatedTriggers = () => (
  <Popover.Root>
    <div class={button.Group}>
      <For each={items}>
        {(item) => (
          <Popover.Trigger value={item.value} class={button.Root}>
            {item.label}
          </Popover.Trigger>
        )}
      </For>
    </div>
    <Portal>
      <Popover.Positioner class={styles.AnimatedPositioner}>
        <Popover.Viewport class={styles.Viewport}>
          <For each={items}>
            {(item) => (
              <Popover.Content value={item.value} class={styles.ViewportContent}>
                <Popover.Title class={styles.Title}>{item.label}</Popover.Title>
                <Popover.Description class={styles.Description}>{item.detail}</Popover.Description>
              </Popover.Content>
            )}
          </For>
        </Popover.Viewport>
      </Popover.Positioner>
    </Portal>
  </Popover.Root>
)
