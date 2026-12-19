import { Menu } from '@ark-ui/react/menu'
import { ChevronDownIcon } from 'lucide-react'
import { useState } from 'react'
import field from 'styles/field.module.css'
import styles from 'styles/menu.module.css'

export const DisabledItems = () => {
  const [text, setText] = useState('')
  const [clipboard, setClipboard] = useState('')

  const handleSelect = (value: string) => {
    if (value === 'cut') {
      setClipboard(text)
      setText('')
    }
    if (value === 'copy') setClipboard(text)
    if (value === 'paste') setText((prev) => prev + clipboard)
    if (value === 'clear') setText('')
  }

  return (
    <div className="stack">
      <input
        className={field.Input}
        aria-label="Note"
        placeholder="Type a note, then open Edit"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <Menu.Root onSelect={(details) => handleSelect(details.value)}>
        <Menu.Trigger className={styles.Trigger}>
          Edit
          <Menu.Indicator className={styles.Indicator}>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
        <Menu.Positioner className={styles.Positioner}>
          <Menu.Content className={styles.Content}>
            <Menu.List className={styles.List}>
              <Menu.Item className={styles.Item} value="cut" disabled={!text}>
                Cut
              </Menu.Item>
              <Menu.Item className={styles.Item} value="copy" disabled={!text}>
                Copy
              </Menu.Item>
              <Menu.Item className={styles.Item} value="paste" disabled={!clipboard}>
                Paste
              </Menu.Item>
              <Menu.Separator className={styles.Separator} />
              <Menu.Item className={styles.Item} value="clear" disabled={!text}>
                Clear
              </Menu.Item>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  )
}
