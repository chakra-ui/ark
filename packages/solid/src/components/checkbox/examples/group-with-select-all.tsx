import { Checkbox } from '@ark-ui/solid/checkbox'
import { CheckIcon, MinusIcon } from 'lucide-solid'
import { For, createSignal, createMemo } from 'solid-js'
import styles from 'styles/checkbox.module.css'

const CheckboxItem = (props: Checkbox.RootProps) => (
  <Checkbox.Root class={styles.Root} {...props}>
    <Checkbox.Control class={styles.Control}>
      <Checkbox.Indicator class={styles.Indicator}>
        <CheckIcon />
      </Checkbox.Indicator>
      <Checkbox.Indicator class={styles.Indicator} indeterminate>
        <MinusIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label class={styles.Label}>{props.children}</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
)

export const GroupWithSelectAll = () => {
  const [value, setValue] = createSignal<string[]>([])

  const enabled = items.filter((item) => !item.disabled).map((item) => item.value)
  const locked = createMemo(() => value().filter((v) => !enabled.includes(v)))

  const handleSelectAll = (checked: boolean) => {
    setValue(checked ? [...locked(), ...enabled] : locked())
  }

  const selected = createMemo(() => enabled.filter((v) => value().includes(v)).length)
  const allSelected = createMemo(() => selected() === enabled.length)
  const indeterminate = createMemo(() => selected() > 0 && !allSelected())

  return (
    <div style={{ display: 'flex', 'flex-direction': 'column', gap: '10px' }}>
      <output>Selected: {JSON.stringify(value())}</output>

      <CheckboxItem
        checked={indeterminate() ? 'indeterminate' : allSelected()}
        onCheckedChange={(details) => handleSelectAll(!!details.checked)}
      >
        JSX Frameworks
      </CheckboxItem>

      <Checkbox.Group
        class={styles.Group}
        style={{ 'margin-inline-start': '1rem' }}
        value={value}
        onValueChange={setValue}
        name="framework"
      >
        <For each={items}>
          {(item) => (
            <CheckboxItem value={item.value} disabled={item.disabled}>
              {item.label}
            </CheckboxItem>
          )}
        </For>
      </Checkbox.Group>
    </div>
  )
}

const items = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
  { label: 'Qwik', value: 'qwik', disabled: true },
]
