<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { Portal } from '@ark-ui/svelte/portal'
  import { FileIcon, FolderIcon } from 'lucide-svelte'
  import styles from 'styles/menu.module.css'

  const files = [
    { id: 'src', name: 'src', type: 'folder' },
    { id: 'readme', name: 'README.md', type: 'file' },
    { id: 'package', name: 'package.json', type: 'file' },
  ]

  let activeId = $state<string | null>(null)
  const activeFile = $derived(files.find((file) => file.id === activeId))
</script>

<Menu.Root onTriggerValueChange={(e) => (activeId = e.value)}>
  <div class={styles.FileGrid}>
    {#each files as file (file.id)}
      <Menu.ContextTrigger value={file.id} class={styles.FileItem}>
        {#if file.type === 'folder'}
          <FolderIcon />
        {:else}
          <FileIcon />
        {/if}
        {file.name}
      </Menu.ContextTrigger>
    {/each}
  </div>
  <Portal>
    <Menu.Positioner class={styles.Positioner}>
      <Menu.Content class={styles.Content}>
        <Menu.List class={styles.List}>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel class={styles.ItemGroupLabel}>{activeFile?.name}</Menu.ItemGroupLabel>
            <Menu.Item class={styles.Item} value="open">Open</Menu.Item>
            <Menu.Item class={styles.Item} value="rename">Rename</Menu.Item>
            <Menu.Item class={styles.Item} value="delete">Delete</Menu.Item>
          </Menu.ItemGroup>
        </Menu.List>
      </Menu.Content>
    </Menu.Positioner>
  </Portal>
</Menu.Root>
