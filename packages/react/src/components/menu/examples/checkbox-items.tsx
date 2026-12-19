import { Menu } from '@ark-ui/react/menu'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/menu.module.css'

const columns = [
  { value: 'name', label: 'Name', required: true },
  { value: 'status', label: 'Status' },
  { value: 'owner', label: 'Owner' },
  { value: 'updated', label: 'Last updated' },
  { value: 'size', label: 'Size' },
]

export const CheckboxItems = () => {
  const [visible, setVisible] = useState(['name', 'status', 'owner'])

  const toggle = (value: string, checked: boolean) => {
    setVisible((prev) => (checked ? [...prev, value] : prev.filter((v) => v !== value)))
  }

  return (
    <div className="stack">
      <output>
        Columns:{' '}
        {columns
          .filter((c) => visible.includes(c.value))
          .map((c) => c.label)
          .join(', ')}
      </output>
      <Menu.Root>
        <Menu.Trigger className={styles.Trigger}>
          Columns
          <Menu.Indicator className={styles.Indicator}>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
        <Menu.Positioner className={styles.Positioner}>
          <Menu.Content className={styles.Content}>
            <Menu.List className={styles.List}>
              {columns.map((column) => (
                <Menu.CheckboxItem
                  key={column.value}
                  className={styles.CheckboxItem}
                  value={column.value}
                  checked={visible.includes(column.value)}
                  onCheckedChange={(checked) => toggle(column.value, checked)}
                  disabled={column.required}
                  closeOnSelect={false}
                >
                  <Menu.ItemIndicator className={styles.ItemIndicator}>
                    <CheckIcon />
                  </Menu.ItemIndicator>
                  <Menu.ItemText className={styles.ItemText}>{column.label}</Menu.ItemText>
                </Menu.CheckboxItem>
              ))}
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  )
}
