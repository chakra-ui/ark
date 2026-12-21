import { Menu } from '@ark-ui/react/menu'
import { Portal } from '@ark-ui/react/portal'
import { Toolbar } from '@ark-ui/react/toolbar'
import { ChevronDownIcon } from 'lucide-react'
import { useState } from 'react'
import menu from 'styles/menu.module.css'
import styles from 'styles/toolbar.module.css'

const blocks = [
  { value: 'table', label: 'Table' },
  { value: 'image', label: 'Image' },
  { value: 'divider', label: 'Divider' },
]

export const WithMenu = () => {
  const [inserted, setInserted] = useState<string[]>([])

  return (
    <div className={styles.Editor}>
      <Toolbar.Root className={styles.Root} aria-label="Document">
        <Toolbar.Context>
          {(toolbar) => (
            <Menu.Root
              ids={{ trigger: toolbar.getItemId('insert') }}
              onSelect={(details) =>
                setInserted((prev) => [...prev, blocks.find((block) => block.value === details.value)?.label ?? ''])
              }
            >
              <Toolbar.Item
                value="insert"
                render={
                  <Menu.Trigger className={styles.Item}>
                    Insert <ChevronDownIcon />
                  </Menu.Trigger>
                }
              />
              <Portal>
                <Menu.Positioner className={menu.Positioner}>
                  <Menu.Content className={menu.Content}>
                    <Menu.List className={menu.List}>
                      {blocks.map((block) => (
                        <Menu.Item key={block.value} value={block.value} className={menu.Item}>
                          {block.label}
                        </Menu.Item>
                      ))}
                    </Menu.List>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          )}
        </Toolbar.Context>
      </Toolbar.Root>
      <p className={styles.Preview}>{inserted.length ? `Inserted: ${inserted.join(', ')}` : 'Nothing inserted yet'}</p>
    </div>
  )
}
