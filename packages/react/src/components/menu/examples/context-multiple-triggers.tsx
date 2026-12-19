import { Menu } from '@ark-ui/react/menu'
import { Portal } from '@ark-ui/react/portal'
import { FileIcon, FolderIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/menu.module.css'

const files = [
  { id: 'src', name: 'src', type: 'folder' },
  { id: 'readme', name: 'README.md', type: 'file' },
  { id: 'package', name: 'package.json', type: 'file' },
]

export const ContextMultipleTriggers = () => {
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeFile = files.find((file) => file.id === activeId)

  return (
    <Menu.Root onTriggerValueChange={(e) => setActiveId(e.value)}>
      <div className={styles.FileGrid}>
        {files.map((file) => (
          <Menu.ContextTrigger key={file.id} value={file.id} className={styles.FileItem}>
            {file.type === 'folder' ? <FolderIcon /> : <FileIcon />}
            {file.name}
          </Menu.ContextTrigger>
        ))}
      </div>
      <Portal>
        <Menu.Positioner className={styles.Positioner}>
          <Menu.Content className={styles.Content}>
            <Menu.List className={styles.List}>
              <Menu.ItemGroup>
                <Menu.ItemGroupLabel className={styles.ItemGroupLabel}>{activeFile?.name}</Menu.ItemGroupLabel>
                <Menu.Item className={styles.Item} value="open">
                  Open
                </Menu.Item>
                <Menu.Item className={styles.Item} value="rename">
                  Rename
                </Menu.Item>
                <Menu.Item className={styles.Item} value="delete">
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
