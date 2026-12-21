import { Tabs } from '@ark-ui/react/tabs'
import { FileIcon, FolderIcon, GitForkIcon, SearchIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/tabs.module.css'

const files = ['src/app.tsx', 'src/routes.tsx', 'src/styles.css', 'package.json']

const changes = [
  { file: 'src/app.tsx', status: 'M' },
  { file: 'src/routes.tsx', status: 'A' },
]

export const Deselectable = () => {
  const [panel, setPanel] = useState<string | null>('explorer')

  return (
    <Tabs.Root
      className={styles.Workbench}
      orientation="vertical"
      deselectable
      value={panel}
      onValueChange={(details) => setPanel(details.value)}
    >
      <Tabs.List className={styles.ActivityBar} aria-label="Side bar">
        <Tabs.Trigger className={styles.Trigger} value="explorer" aria-label="Explorer">
          <FolderIcon />
        </Tabs.Trigger>
        <Tabs.Trigger className={styles.Trigger} value="search" aria-label="Search">
          <SearchIcon />
        </Tabs.Trigger>
        <Tabs.Trigger className={styles.Trigger} value="changes" aria-label="Source control">
          <GitForkIcon />
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content className={styles.SidePanel} value="explorer">
        <h3 className={styles.PanelTitle}>Explorer</h3>
        {files.map((file) => (
          <span key={file} className={styles.FileRow}>
            <FileIcon />
            {file}
          </span>
        ))}
      </Tabs.Content>
      <Tabs.Content className={styles.SidePanel} value="search">
        <h3 className={styles.PanelTitle}>Search</h3>
        <input className={styles.SearchInput} placeholder="Search files" aria-label="Search files" />
      </Tabs.Content>
      <Tabs.Content className={styles.SidePanel} value="changes">
        <h3 className={styles.PanelTitle}>Source control</h3>
        {changes.map((change) => (
          <span key={change.file} className={styles.FileRow}>
            <FileIcon />
            {change.file}
            <span className={styles.FileStatus}>{change.status}</span>
          </span>
        ))}
      </Tabs.Content>

      <div className={styles.Editor}>
        <div className={styles.EditorTab}>src/app.tsx</div>
        <pre className={styles.EditorBody}>{'export function App() {\n  return <Routes />\n}'}</pre>
      </div>
    </Tabs.Root>
  )
}
