import { Portal } from '@ark-ui/react/portal'
import { Tooltip } from '@ark-ui/react/tooltip'
import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/tooltip.module.css'

const tools = [
  { id: 'bold', label: 'Bold', icon: BoldIcon },
  { id: 'italic', label: 'Italic', icon: ItalicIcon },
  { id: 'underline', label: 'Underline', icon: UnderlineIcon },
]

export const ControlledMultipleTriggers = () => {
  const [open, setOpen] = useState(false)
  const [triggerValue, setTriggerValue] = useState<string | null>(null)
  const activeTool = tools.find((tool) => tool.id === triggerValue)

  return (
    <Tooltip.Root
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      triggerValue={triggerValue}
      onTriggerValueChange={(e) => setTriggerValue(e.value)}
    >
      <div className={button.Group}>
        <div className={styles.Toolbar}>
          {tools.map((tool) => (
            <Tooltip.Trigger key={tool.id} value={tool.id} className={styles.ToolbarButton} aria-label={tool.label}>
              <tool.icon />
            </Tooltip.Trigger>
          ))}
        </div>
        <button
          type="button"
          className={button.Root}
          onClick={() => {
            setTriggerValue('underline')
            setOpen(true)
          }}
        >
          Show Underline hint
        </button>
      </div>
      <Portal>
        <Tooltip.Positioner className={styles.Positioner}>
          <Tooltip.Content className={styles.Content}>{activeTool?.label}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}
