import { Menu } from '@ark-ui/solid/menu'
import { Menubar } from '@ark-ui/solid/menubar'
import { CheckIcon } from 'lucide-solid'
import { For, Show, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import menu from 'styles/menu.module.css'
import styles from 'styles/menubar.module.css'

const zoomLevels = ['75', '100', '125']

export const ViewOptions = () => {
  const [ruler, setRuler] = createSignal(true)
  const [wrap, setWrap] = createSignal(true)
  const [zoom, setZoom] = createSignal('100')

  return (
    <div class={styles.Editor}>
      <Menubar.Root class={styles.Root}>
        <Menu.Root>
          <Menu.Trigger class={styles.Trigger}>File</Menu.Trigger>
          <Portal>
            <Menu.Positioner class={menu.Positioner}>
              <Menu.Content class={menu.Content}>
                <Menu.List class={menu.List}>
                  <Menu.Item class={menu.Item} value="new">
                    New
                    <span class={styles.Shortcut}>⌘N</span>
                  </Menu.Item>
                  <Menu.Item class={menu.Item} value="save">
                    Save
                    <span class={styles.Shortcut}>⌘S</span>
                  </Menu.Item>
                </Menu.List>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>

        <Menu.Root>
          <Menu.Trigger class={styles.Trigger}>View</Menu.Trigger>
          <Portal>
            <Menu.Positioner class={menu.Positioner}>
              <Menu.Content class={menu.Content}>
                <Menu.List class={menu.List}>
                  <Menu.CheckboxItem
                    class={`${menu.CheckboxItem} ${styles.OptionItem}`}
                    value="ruler"
                    checked={ruler()}
                    onCheckedChange={setRuler}
                  >
                    <Menu.ItemIndicator class={menu.ItemIndicator}>
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText class={menu.ItemText}>Show ruler</Menu.ItemText>
                    <span class={styles.Shortcut}>⌘⇧R</span>
                  </Menu.CheckboxItem>
                  <Menu.CheckboxItem
                    class={`${menu.CheckboxItem} ${styles.OptionItem}`}
                    value="wrap"
                    checked={wrap()}
                    onCheckedChange={setWrap}
                  >
                    <Menu.ItemIndicator class={menu.ItemIndicator}>
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText class={menu.ItemText}>Word wrap</Menu.ItemText>
                    <span class={styles.Shortcut}>⌥Z</span>
                  </Menu.CheckboxItem>
                  <Menu.Separator class={menu.Separator} />
                  <Menu.RadioItemGroup
                    class={menu.ItemGroup}
                    value={zoom()}
                    onValueChange={(details) => setZoom(details.value)}
                  >
                    <Menu.ItemGroupLabel class={menu.ItemGroupLabel}>Zoom</Menu.ItemGroupLabel>
                    <For each={zoomLevels}>
                      {(level) => (
                        <Menu.RadioItem class={`${menu.RadioItem} ${styles.OptionItem}`} value={level}>
                          <Menu.ItemIndicator class={menu.ItemIndicator}>
                            <CheckIcon />
                          </Menu.ItemIndicator>
                          <Menu.ItemText class={menu.ItemText}>{level}%</Menu.ItemText>
                        </Menu.RadioItem>
                      )}
                    </For>
                  </Menu.RadioItemGroup>
                </Menu.List>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Menubar.Root>

      <div class={styles.Document}>
        <Show when={ruler()}>
          <div class={styles.Ruler} />
        </Show>
        <p class={styles.Page} data-nowrap={wrap() ? undefined : ''} data-zoom={zoom()}>
          The launch checklist covers pricing, docs, the changelog, and the support rota for the first week after
          release.
        </p>
      </div>
    </div>
  )
}
