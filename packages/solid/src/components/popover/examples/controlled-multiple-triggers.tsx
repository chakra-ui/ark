import { Popover } from '@ark-ui/solid/popover'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { id: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { id: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { id: 'archive', label: 'Archive', detail: 'Move this item to the archive.' },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = createSignal(false)
  const [triggerValue, setTriggerValue] = createSignal<string | null>(null)
  const activeItem = () => items.find((item) => item.id === triggerValue())

  return (
    <Popover.Root
      open={open()}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue()}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div class={button.Group}>
        <For each={items}>
          {(item) => (
            <Popover.Trigger value={item.id} class={button.Root}>
              {item.label}
            </Popover.Trigger>
          )}
        </For>
        <button
          type="button"
          class={button.Root}
          onClick={() => {
            setTriggerValue('archive')
            setOpen(true)
          }}
        >
          Open Archive from code
        </button>
      </div>
      <Portal>
        <Popover.Positioner class={styles.Positioner}>
          <Popover.Content class={styles.Content}>
            <Popover.Title class={styles.Title}>{activeItem()?.label}</Popover.Title>
            <Popover.Description class={styles.Description}>{activeItem()?.detail}</Popover.Description>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  )
}
