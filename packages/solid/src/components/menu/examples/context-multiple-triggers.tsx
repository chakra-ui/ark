import { Menu } from '@ark-ui/solid/menu'
import { FileIcon, FolderIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/menu.module.css'

const files = [
  { id: 'src', name: 'src', type: 'folder' },
  { id: 'readme', name: 'README.md', type: 'file' },
  { id: 'package', name: 'package.json', type: 'file' },
]

export const ContextMultipleTriggers = () => {
  const [activeId, setActiveId] = createSignal<string | null>(null)
  const activeFile = () => files.find((file) => file.id === activeId())

  return (
    <Menu.Root onTriggerValueChange={(e) => setActiveId(e.value)}>
      <div class={styles.FileGrid}>
        <For each={files}>
          {(file) => (
            <Menu.ContextTrigger value={file.id} class={styles.FileItem}>
              {file.type === 'folder' ? <FolderIcon /> : <FileIcon />}
              {file.name}
            </Menu.ContextTrigger>
          )}
        </For>
      </div>
      <Portal>
        <Menu.Positioner class={styles.Positioner}>
          <Menu.Content class={styles.Content}>
            <Menu.List class={styles.List}>
              <Menu.ItemGroup>
                <Menu.ItemGroupLabel class={styles.ItemGroupLabel}>{activeFile()?.name}</Menu.ItemGroupLabel>
                <Menu.Item class={styles.Item} value="open">
                  Open
                </Menu.Item>
                <Menu.Item class={styles.Item} value="rename">
                  Rename
                </Menu.Item>
                <Menu.Item class={styles.Item} value="delete">
                  Delete
                </Menu.Item>
              </Menu.ItemGroup>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}
