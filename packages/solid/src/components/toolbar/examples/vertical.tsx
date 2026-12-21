import { Toolbar } from '@ark-ui/solid/toolbar'
import { EraserIcon, MousePointer2Icon, PenIcon, SquareIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Dynamic } from '@solidjs/web'
import styles from 'styles/toolbar.module.css'

const tools = [
  { value: 'select', label: 'Select', icon: MousePointer2Icon },
  { value: 'pen', label: 'Pen', icon: PenIcon },
  { value: 'shape', label: 'Shape', icon: SquareIcon },
  { value: 'eraser', label: 'Eraser', icon: EraserIcon },
]

export const Vertical = () => {
  const [tool, setTool] = createSignal('select')

  return (
    <div class={styles.Canvas}>
      <Toolbar.Root class={styles.Root} orientation="vertical" aria-label="Drawing tools">
        <For each={tools}>
          {(item) => (
            <Toolbar.Item
              value={item.value}
              class={styles.Item}
              aria-label={item.label}
              aria-pressed={tool() === item.value ? 'true' : 'false'}
              onClick={() => setTool(item.value)}
            >
              <Dynamic component={item.icon} />
            </Toolbar.Item>
          )}
        </For>
      </Toolbar.Root>
      <p class={styles.Preview}>Tool: {tools.find((t) => t.value === tool())?.label}</p>
    </div>
  )
}
