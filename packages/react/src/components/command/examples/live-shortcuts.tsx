import { Command, createListCollection } from '@ark-ui/react/command'
import { useFormatHotkey, useHotkeys } from '@ark-ui/react/hotkeys'
import { SearchIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/command.module.css'

type Setting = 'sidebar' | 'lineNumbers' | 'wordWrap'

const actions = [
  { value: 'sidebar', label: 'Toggle sidebar', hotkey: 'mod+shift+E' },
  { value: 'lineNumbers', label: 'Toggle line numbers', hotkey: 'mod+shift+L' },
  { value: 'wordWrap', label: 'Toggle word wrap', hotkey: 'alt+Z' },
] as const

const collection = createListCollection({ items: [...actions] })

export const LiveShortcuts = () => {
  const formatHotkey = useFormatHotkey()
  const [settings, setSettings] = useState<Record<Setting, boolean>>({
    sidebar: true,
    lineNumbers: true,
    wordWrap: false,
  })

  const toggle = (setting: Setting) => setSettings((prev) => ({ ...prev, [setting]: !prev[setting] }))

  useHotkeys({
    commands: actions.map((action) => ({
      hotkey: action.hotkey,
      label: action.label,
      action: () => toggle(action.value),
    })),
  })

  return (
    <div className="stack">
      <div className={styles.Status}>
        <span data-on={settings.sidebar || undefined}>Sidebar</span>
        <span data-on={settings.lineNumbers || undefined}>Line numbers</span>
        <span data-on={settings.wordWrap || undefined}>Word wrap</span>
      </div>
      <Command.Root
        className={styles.Root}
        collection={collection}
        onSelect={(details) => toggle(details.itemValue as Setting)}
      >
        <Command.Label className={styles.Label}>Run a command, or press its shortcut anywhere</Command.Label>
        <Command.Control className={styles.Control}>
          <SearchIcon />
          <Command.Input className={styles.Input} placeholder="Type a command..." />
        </Command.Control>
        <Command.Context>
          {(command) => (
            <Command.List className={styles.List}>
              {command.collection.items.map((item) => (
                <Command.Item key={item.value} item={item} className={styles.Item}>
                  <Command.ItemText className={styles.ItemText}>{item.label}</Command.ItemText>
                  <kbd className={styles.Shortcut}>{formatHotkey(item.hotkey)}</kbd>
                </Command.Item>
              ))}
            </Command.List>
          )}
        </Command.Context>
        <Command.Empty className={styles.Empty}>No commands found</Command.Empty>
      </Command.Root>
    </div>
  )
}
