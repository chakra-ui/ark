import { Tooltip } from '@ark-ui/solid/tooltip'
import { BoldIcon, ItalicIcon, StrikethroughIcon, UnderlineIcon } from 'lucide-solid'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/tooltip.module.css'

const tools = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic text', icon: ItalicIcon },
  { value: 'underline', label: 'Underline the selected text', icon: UnderlineIcon },
  { value: 'strikethrough', label: 'Strikethrough', icon: StrikethroughIcon },
]

export const AnimatedTriggers = () => (
  <Tooltip.Root>
    <div class={styles.Toolbar}>
      <For each={tools}>
        {(tool) => (
          <Tooltip.Trigger value={tool.value} class={styles.ToolbarButton} aria-label={tool.label}>
            <tool.icon />
          </Tooltip.Trigger>
        )}
      </For>
    </div>
    <Portal>
      <Tooltip.Positioner class={styles.AnimatedPositioner}>
        <Tooltip.Viewport class={styles.Viewport}>
          <For each={tools}>
            {(tool) => (
              <Tooltip.Content value={tool.value} class={styles.ViewportContent}>
                {tool.label}
              </Tooltip.Content>
            )}
          </For>
        </Tooltip.Viewport>
      </Tooltip.Positioner>
    </Portal>
  </Tooltip.Root>
)
