import { Menu } from '@ark-ui/react/menu'
import { Portal } from '@ark-ui/react/portal'
import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const menus = [
  { value: 'file', label: 'File', items: ['New file', 'Open…', 'Save', 'Save as…'] },
  { value: 'edit', label: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
  { value: 'view', label: 'View', items: ['Zoom in', 'Zoom out', 'Toggle full screen'] },
]

export const AnimatedTriggers = () => (
  <Menu.Root positioning={{ placement: 'bottom-start' }}>
    <div className={button.Group}>
      {menus.map((menu) => (
        <Menu.Trigger key={menu.value} value={menu.value} className={button.Root}>
          {menu.label}
        </Menu.Trigger>
      ))}
    </div>
    <Portal>
      <Menu.Positioner className={styles.AnimatedPositioner}>
        <Menu.Viewport className={styles.Viewport}>
          {menus.map((menu) => (
            <Menu.Content key={menu.value} value={menu.value} className={styles.ViewportContent}>
              <Menu.List className={styles.List}>
                {menu.items.map((item) => (
                  <Menu.Item key={item} value={`${menu.value}:${item}`} className={styles.Item}>
                    {item}
                  </Menu.Item>
                ))}
              </Menu.List>
            </Menu.Content>
          ))}
        </Menu.Viewport>
      </Menu.Positioner>
    </Portal>
  </Menu.Root>
)
