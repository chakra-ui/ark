import { Menu } from '@ark-ui/solid/menu'
import { CheckIcon, ChevronDownIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import styles from 'styles/menu.module.css'

const columns = [
  { value: 'name', label: 'Name', required: true },
  { value: 'status', label: 'Status' },
  { value: 'owner', label: 'Owner' },
  { value: 'updated', label: 'Last updated' },
  { value: 'size', label: 'Size' },
]

export const CheckboxItems = () => {
  const [visible, setVisible] = createSignal(['name', 'status', 'owner'])

  const toggle = (value: string, checked: boolean) => {
    setVisible((prev) => (checked ? [...prev, value] : prev.filter((v) => v !== value)))
  }

  return (
    <div class="stack">
      <output>
        Columns:{' '}
        {columns
          .filter((c) => visible().includes(c.value))
          .map((c) => c.label)
          .join(', ')}
      </output>
      <Menu.Root>
        <Menu.Trigger class={styles.Trigger}>
          Columns
          <Menu.Indicator class={styles.Indicator}>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
        <Menu.Positioner class={styles.Positioner}>
          <Menu.Content class={styles.Content}>
            <Menu.List class={styles.List}>
              <For each={columns}>
                {(column) => (
                  <Menu.CheckboxItem
                    class={styles.CheckboxItem}
                    value={column.value}
                    checked={visible().includes(column.value)}
                    onCheckedChange={(checked) => toggle(column.value, checked)}
                    disabled={column.required}
                    closeOnSelect={false}
                  >
                    <Menu.ItemIndicator class={styles.ItemIndicator}>
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText class={styles.ItemText}>{column.label}</Menu.ItemText>
                  </Menu.CheckboxItem>
                )}
              </For>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  )
}
