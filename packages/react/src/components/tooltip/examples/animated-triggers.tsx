import { Portal } from '@ark-ui/react/portal'
import { Tooltip } from '@ark-ui/react/tooltip'
import { BoldIcon, ItalicIcon, StrikethroughIcon, UnderlineIcon } from 'lucide-react'
import styles from 'styles/tooltip.module.css'

const tools = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic text', icon: ItalicIcon },
  { value: 'underline', label: 'Underline the selected text', icon: UnderlineIcon },
  { value: 'strikethrough', label: 'Strikethrough', icon: StrikethroughIcon },
]

export const AnimatedTriggers = () => (
  <Tooltip.Root>
    <div className={styles.Toolbar}>
      {tools.map((tool) => (
        <Tooltip.Trigger key={tool.value} value={tool.value} className={styles.ToolbarButton} aria-label={tool.label}>
          <tool.icon />
        </Tooltip.Trigger>
      ))}
    </div>
    <Portal>
      <Tooltip.Positioner className={styles.AnimatedPositioner}>
        <Tooltip.Viewport className={styles.Viewport}>
          {tools.map((tool) => (
            <Tooltip.Content key={tool.value} value={tool.value} className={styles.ViewportContent}>
              {tool.label}
            </Tooltip.Content>
          ))}
        </Tooltip.Viewport>
      </Tooltip.Positioner>
    </Portal>
  </Tooltip.Root>
)
