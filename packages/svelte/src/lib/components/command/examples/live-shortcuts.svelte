<script lang="ts">
  import { Command, createListCollection } from '@ark-ui/svelte/command'
  import { useFormatHotkey, useHotkeys } from '@ark-ui/svelte/hotkeys'
  import { SearchIcon } from 'lucide-svelte'
  import styles from 'styles/command.module.css'

  type Setting = 'sidebar' | 'lineNumbers' | 'wordWrap'

  const actions = [
    { value: 'sidebar', label: 'Toggle sidebar', hotkey: 'mod+shift+E' },
    { value: 'lineNumbers', label: 'Toggle line numbers', hotkey: 'mod+shift+L' },
    { value: 'wordWrap', label: 'Toggle word wrap', hotkey: 'alt+Z' },
  ] as const

  const collection = createListCollection({ items: [...actions] })

  const formatHotkey = useFormatHotkey()
  const settings = $state<Record<Setting, boolean>>({ sidebar: true, lineNumbers: true, wordWrap: false })

  const toggle = (setting: Setting) => {
    settings[setting] = !settings[setting]
  }

  useHotkeys({
    commands: actions.map((action) => ({
      hotkey: action.hotkey,
      label: action.label,
      action: () => toggle(action.value),
    })),
  })
</script>

<div class="stack">
  <div class={styles.Status}>
    <span data-on={settings.sidebar || undefined}>Sidebar</span>
    <span data-on={settings.lineNumbers || undefined}>Line numbers</span>
    <span data-on={settings.wordWrap || undefined}>Word wrap</span>
  </div>
  <Command.Root class={styles.Root} {collection} onSelect={(details) => toggle(details.itemValue as Setting)}>
    <Command.Label class={styles.Label}>Run a command, or press its shortcut anywhere</Command.Label>
    <Command.Control class={styles.Control}>
      <SearchIcon />
      <Command.Input class={styles.Input} placeholder="Type a command..." />
    </Command.Control>
    <Command.Context>
      {#snippet render(command)}
        <Command.List class={styles.List}>
          {#each command().collection.items as item (item.value)}
            <Command.Item {item} class={styles.Item}>
              <Command.ItemText class={styles.ItemText}>{item.label}</Command.ItemText>
              <kbd class={styles.Shortcut}>{formatHotkey(item.hotkey)}</kbd>
            </Command.Item>
          {/each}
        </Command.List>
      {/snippet}
    </Command.Context>
    <Command.Empty class={styles.Empty}>No commands found</Command.Empty>
  </Command.Root>
</div>
