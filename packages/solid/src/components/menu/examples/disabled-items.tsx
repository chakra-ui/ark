import { Menu } from '@ark-ui/solid/menu'
import { ChevronDownIcon } from 'lucide-solid'
import { createSignal } from 'solid-js'
import field from 'styles/field.module.css'
import styles from 'styles/menu.module.css'

export const DisabledItems = () => {
  const [text, setText] = createSignal('')
  const [clipboard, setClipboard] = createSignal('')

  const handleSelect = (value: string) => {
    if (value === 'cut') {
      setClipboard(text())
      setText('')
    }
    if (value === 'copy') setClipboard(text())
    if (value === 'paste') setText((prev) => prev + clipboard())
    if (value === 'clear') setText('')
  }

  return (
    <div class="stack">
      <input
        class={field.Input}
        aria-label="Note"
        placeholder="Type a note, then open Edit"
        value={text()}
        onInput={(event) => setText(event.currentTarget.value)}
      />
      <Menu.Root onSelect={(details) => handleSelect(details.value)}>
        <Menu.Trigger class={styles.Trigger}>
          Edit
          <Menu.Indicator class={styles.Indicator}>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
        <Menu.Positioner class={styles.Positioner}>
          <Menu.Content class={styles.Content}>
            <Menu.List class={styles.List}>
              <Menu.Item class={styles.Item} value="cut" disabled={!text()}>
                Cut
              </Menu.Item>
              <Menu.Item class={styles.Item} value="copy" disabled={!text()}>
                Copy
              </Menu.Item>
              <Menu.Item class={styles.Item} value="paste" disabled={!clipboard()}>
                Paste
              </Menu.Item>
              <Menu.Separator class={styles.Separator} />
              <Menu.Item class={styles.Item} value="clear" disabled={!text()}>
                Clear
              </Menu.Item>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  )
}
