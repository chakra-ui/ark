import { Menu } from '@ark-ui/solid/menu'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const menus = [
  { value: 'file', label: 'File', items: ['New file', 'Open…', 'Save', 'Save as…'] },
  { value: 'edit', label: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
  { value: 'view', label: 'View', items: ['Zoom in', 'Zoom out', 'Toggle full screen'] },
]

export const AnimatedTriggers = () => (
  <Menu.Root positioning={{ placement: 'bottom-start' }}>
    <div class={button.Group}>
      <For each={menus}>
        {(menu) => (
          <Menu.Trigger value={menu.value} class={button.Root}>
            {menu.label}
          </Menu.Trigger>
        )}
      </For>
    </div>
    <Portal>
      <Menu.Positioner class={styles.AnimatedPositioner}>
        <Menu.Viewport class={styles.Viewport}>
          <For each={menus}>
            {(menu) => (
              <Menu.Content value={menu.value} class={styles.ViewportContent}>
                <Menu.List class={styles.List}>
                  <For each={menu.items}>
                    {(item) => (
                      <Menu.Item value={`${menu.value}:${item}`} class={styles.Item}>
                        {item}
                      </Menu.Item>
                    )}
                  </For>
                </Menu.List>
              </Menu.Content>
            )}
          </For>
        </Menu.Viewport>
      </Menu.Positioner>
    </Portal>
  </Menu.Root>
)
