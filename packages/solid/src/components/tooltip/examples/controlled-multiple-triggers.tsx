import { Tooltip } from '@ark-ui/solid/tooltip'
import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/tooltip.module.css'

const tools = [
  { id: 'bold', label: 'Bold', icon: BoldIcon },
  { id: 'italic', label: 'Italic', icon: ItalicIcon },
  { id: 'underline', label: 'Underline', icon: UnderlineIcon },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = createSignal(false)
  const [triggerValue, setTriggerValue] = createSignal<string | null>(null)
  const activeTool = () => tools.find((tool) => tool.id === triggerValue())

  return (
    <Tooltip.Root
      open={open()}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue()}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div class={button.Group}>
        <div class={styles.Toolbar}>
          <For each={tools}>
            {(tool) => (
              <Tooltip.Trigger value={tool.id} class={styles.ToolbarButton} aria-label={tool.label}>
                <tool.icon />
              </Tooltip.Trigger>
            )}
          </For>
        </div>
        <button
          type="button"
          class={button.Root}
          onClick={() => {
            setTriggerValue('underline')
            setOpen(true)
          }}
        >
          Show Underline hint
        </button>
      </div>
      <Portal>
        <Tooltip.Positioner class={styles.Positioner}>
          <Tooltip.Content class={styles.Content}>{activeTool()?.label}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}
