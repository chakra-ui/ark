import { Menu } from '@ark-ui/solid/menu'
import { Toolbar } from '@ark-ui/solid/toolbar'
import { ChevronDownIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import menu from 'styles/menu.module.css'
import styles from 'styles/toolbar.module.css'

const blocks = [
  { value: 'table', label: 'Table' },
  { value: 'image', label: 'Image' },
  { value: 'divider', label: 'Divider' },
]

export const WithMenu = () => {
  const [inserted, setInserted] = createSignal<string[]>([])

  return (
    <div class={styles.Editor}>
      <Toolbar.Root class={styles.Root} aria-label="Document">
        <Toolbar.Context>
          {(toolbar) => (
            <Menu.Root
              ids={{ trigger: toolbar().getItemId('insert') }}
              onSelect={(details) =>
                setInserted((prev) => [...prev, blocks.find((block) => block.value === details.value)?.label ?? ''])
              }
            >
              <Toolbar.Item
                value="insert"
                render={(props) => (
                  <Menu.Trigger {...props({ class: styles.Item })}>
                    Insert <ChevronDownIcon />
                  </Menu.Trigger>
                )}
              />
              <Portal>
                <Menu.Positioner class={menu.Positioner}>
                  <Menu.Content class={menu.Content}>
                    <Menu.List class={menu.List}>
                      <For each={blocks}>
                        {(block) => (
                          <Menu.Item value={block.value} class={menu.Item}>
                            {block.label}
                          </Menu.Item>
                        )}
                      </For>
                    </Menu.List>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          )}
        </Toolbar.Context>
      </Toolbar.Root>
      <p class={styles.Preview}>{inserted().length ? `Inserted: ${inserted().join(', ')}` : 'Nothing inserted yet'}</p>
    </div>
  )
}
