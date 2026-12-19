<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/menu.module.css'

  const menus = [
    { value: 'file', label: 'File', items: ['New file', 'Open…', 'Save', 'Save as…'] },
    { value: 'edit', label: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
    { value: 'view', label: 'View', items: ['Zoom in', 'Zoom out', 'Toggle full screen'] },
  ]
</script>

<Menu.Root positioning={{ placement: 'bottom-start' }}>
  <div class={button.Group}>
    {#each menus as menu (menu.value)}
      <Menu.Trigger value={menu.value} class={button.Root}>{menu.label}</Menu.Trigger>
    {/each}
  </div>
  <Portal>
    <Menu.Positioner class={styles.AnimatedPositioner}>
      <Menu.Viewport class={styles.Viewport}>
        {#each menus as menu (menu.value)}
          <Menu.Content value={menu.value} class={styles.ViewportContent}>
            <Menu.List class={styles.List}>
              {#each menu.items as item (item)}
                <Menu.Item value={`${menu.value}:${item}`} class={styles.Item}>{item}</Menu.Item>
              {/each}
            </Menu.List>
          </Menu.Content>
        {/each}
      </Menu.Viewport>
    </Menu.Positioner>
  </Portal>
</Menu.Root>
