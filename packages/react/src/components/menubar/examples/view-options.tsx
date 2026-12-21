import { Menu } from '@ark-ui/react/menu'
import { Menubar } from '@ark-ui/react/menubar'
import { Portal } from '@ark-ui/react/portal'
import { CheckIcon } from 'lucide-react'
import { useState } from 'react'
import menu from 'styles/menu.module.css'
import styles from 'styles/menubar.module.css'

const zoomLevels = ['75', '100', '125']

export const ViewOptions = () => {
  const [ruler, setRuler] = useState(true)
  const [wrap, setWrap] = useState(true)
  const [zoom, setZoom] = useState('100')

  return (
    <div className={styles.Editor}>
      <Menubar.Root className={styles.Root}>
        <Menu.Root>
          <Menu.Trigger className={styles.Trigger}>File</Menu.Trigger>
          <Portal>
            <Menu.Positioner className={menu.Positioner}>
              <Menu.Content className={menu.Content}>
                <Menu.List className={menu.List}>
                  <Menu.Item className={menu.Item} value="new">
                    New
                    <span className={styles.Shortcut}>⌘N</span>
                  </Menu.Item>
                  <Menu.Item className={menu.Item} value="save">
                    Save
                    <span className={styles.Shortcut}>⌘S</span>
                  </Menu.Item>
                </Menu.List>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>

        <Menu.Root>
          <Menu.Trigger className={styles.Trigger}>View</Menu.Trigger>
          <Portal>
            <Menu.Positioner className={menu.Positioner}>
              <Menu.Content className={menu.Content}>
                <Menu.List className={menu.List}>
                  <Menu.CheckboxItem
                    className={`${menu.CheckboxItem} ${styles.OptionItem}`}
                    value="ruler"
                    checked={ruler}
                    onCheckedChange={setRuler}
                  >
                    <Menu.ItemIndicator className={menu.ItemIndicator}>
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText className={menu.ItemText}>Show ruler</Menu.ItemText>
                    <span className={styles.Shortcut}>⌘⇧R</span>
                  </Menu.CheckboxItem>
                  <Menu.CheckboxItem
                    className={`${menu.CheckboxItem} ${styles.OptionItem}`}
                    value="wrap"
                    checked={wrap}
                    onCheckedChange={setWrap}
                  >
                    <Menu.ItemIndicator className={menu.ItemIndicator}>
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText className={menu.ItemText}>Word wrap</Menu.ItemText>
                    <span className={styles.Shortcut}>⌥Z</span>
                  </Menu.CheckboxItem>
                  <Menu.Separator className={menu.Separator} />
                  <Menu.RadioItemGroup
                    className={menu.ItemGroup}
                    value={zoom}
                    onValueChange={(details) => setZoom(details.value)}
                  >
                    <Menu.ItemGroupLabel className={menu.ItemGroupLabel}>Zoom</Menu.ItemGroupLabel>
                    {zoomLevels.map((level) => (
                      <Menu.RadioItem key={level} className={`${menu.RadioItem} ${styles.OptionItem}`} value={level}>
                        <Menu.ItemIndicator className={menu.ItemIndicator}>
                          <CheckIcon />
                        </Menu.ItemIndicator>
                        <Menu.ItemText className={menu.ItemText}>{level}%</Menu.ItemText>
                      </Menu.RadioItem>
                    ))}
                  </Menu.RadioItemGroup>
                </Menu.List>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Menubar.Root>

      <div className={styles.Document}>
        {ruler && <div className={styles.Ruler} />}
        <p className={styles.Page} data-nowrap={wrap ? undefined : ''} data-zoom={zoom}>
          The launch checklist covers pricing, docs, the changelog, and the support rota for the first week after
          release.
        </p>
      </div>
    </div>
  )
}
