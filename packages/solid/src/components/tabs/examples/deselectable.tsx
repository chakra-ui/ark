import { Tabs } from '@ark-ui/solid/tabs'
import { FileIcon, FolderIcon, GitForkIcon, SearchIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import styles from 'styles/tabs.module.css'

const files = ['src/app.tsx', 'src/routes.tsx', 'src/styles.css', 'package.json']

const changes = [
  { file: 'src/app.tsx', status: 'M' },
  { file: 'src/routes.tsx', status: 'A' },
]

export const Deselectable = () => {
  const [panel, setPanel] = createSignal<string | null>('explorer')

  return (
    <Tabs.Root
      class={styles.Workbench}
      orientation="vertical"
      deselectable
      value={panel()}
      onValueChange={(details) => setPanel(details.value)}
    >
      <Tabs.List class={styles.ActivityBar} aria-label="Side bar">
        <Tabs.Trigger class={styles.Trigger} value="explorer" aria-label="Explorer">
          <FolderIcon />
        </Tabs.Trigger>
        <Tabs.Trigger class={styles.Trigger} value="search" aria-label="Search">
          <SearchIcon />
        </Tabs.Trigger>
        <Tabs.Trigger class={styles.Trigger} value="changes" aria-label="Source control">
          <GitForkIcon />
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content class={styles.SidePanel} value="explorer">
        <h3 class={styles.PanelTitle}>Explorer</h3>
        <For each={files}>
          {(file) => (
            <span class={styles.FileRow}>
              <FileIcon />
              {file}
            </span>
          )}
        </For>
      </Tabs.Content>
      <Tabs.Content class={styles.SidePanel} value="search">
        <h3 class={styles.PanelTitle}>Search</h3>
        <input class={styles.SearchInput} placeholder="Search files" aria-label="Search files" />
      </Tabs.Content>
      <Tabs.Content class={styles.SidePanel} value="changes">
        <h3 class={styles.PanelTitle}>Source control</h3>
        <For each={changes}>
          {(change) => (
            <span class={styles.FileRow}>
              <FileIcon />
              {change.file}
              <span class={styles.FileStatus}>{change.status}</span>
            </span>
          )}
        </For>
      </Tabs.Content>

      <div class={styles.Editor}>
        <div class={styles.EditorTab}>src/app.tsx</div>
        <pre class={styles.EditorBody}>{'export function App() {\n  return <Routes />\n}'}</pre>
      </div>
    </Tabs.Root>
  )
}
