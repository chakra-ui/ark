import { Toolbar } from '@ark-ui/react/toolbar'
import { EraserIcon, MousePointer2Icon, PenIcon, SquareIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/toolbar.module.css'

const tools = [
  { value: 'select', label: 'Select', icon: MousePointer2Icon },
  { value: 'pen', label: 'Pen', icon: PenIcon },
  { value: 'shape', label: 'Shape', icon: SquareIcon },
  { value: 'eraser', label: 'Eraser', icon: EraserIcon },
]

export const Vertical = () => {
  const [tool, setTool] = useState('select')

  return (
    <div className={styles.Canvas}>
      <Toolbar.Root className={styles.Root} orientation="vertical" aria-label="Drawing tools">
        {tools.map(({ value, label, icon: Icon }) => (
          <Toolbar.Item
            key={value}
            value={value}
            className={styles.Item}
            aria-label={label}
            aria-pressed={tool === value}
            onClick={() => setTool(value)}
          >
            <Icon />
          </Toolbar.Item>
        ))}
      </Toolbar.Root>
      <p className={styles.Preview}>Tool: {tools.find((t) => t.value === tool)?.label}</p>
    </div>
  )
}
