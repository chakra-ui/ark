import { Dialog } from '@ark-ui/solid/dialog'
import { XIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'

const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = createSignal(false)
  const [triggerValue, setTriggerValue] = createSignal<string | null>(null)
  const activeUser = () => users.find((user) => user.id === triggerValue())

  return (
    <Dialog.Root
      open={open()}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue()}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div class={button.Group}>
        <For each={users}>
          {(user) => (
            <Dialog.Trigger value={user.id} class={button.Root}>
              Edit {user.name}
            </Dialog.Trigger>
          )}
        </For>
      </div>
      <button
        type="button"
        class={button.Root}
        onClick={() => {
          setTriggerValue('3')
          setOpen(true)
        }}
      >
        Open Carol from code
      </button>
      <Portal>
        <Dialog.Backdrop class={styles.Backdrop} />
        <Dialog.Positioner class={styles.Positioner}>
          <Dialog.Content class={styles.Content}>
            <Dialog.Title class={styles.Title}>{activeUser()?.name}</Dialog.Title>
            <Dialog.Description class={styles.Description}>{activeUser()?.email}</Dialog.Description>
            <Dialog.CloseTrigger class={styles.CloseTrigger}>
              <XIcon />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
