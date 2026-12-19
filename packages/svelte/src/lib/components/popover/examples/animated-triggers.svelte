<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/popover.module.css'

  const items = [
    { value: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
    { value: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
    { value: 'archive', label: 'Archive', detail: 'Move this item to the archive. You can restore it at any time.' },
  ]
</script>

<Popover.Root>
  <div class={button.Group}>
    {#each items as item (item.value)}
      <Popover.Trigger value={item.value} class={button.Root}>{item.label}</Popover.Trigger>
    {/each}
  </div>
  <Portal>
    <Popover.Positioner class={styles.AnimatedPositioner}>
      <Popover.Viewport class={styles.Viewport}>
        {#each items as item (item.value)}
          <Popover.Content value={item.value} class={styles.ViewportContent}>
            <Popover.Title class={styles.Title}>{item.label}</Popover.Title>
            <Popover.Description class={styles.Description}>{item.detail}</Popover.Description>
          </Popover.Content>
        {/each}
      </Popover.Viewport>
    </Popover.Positioner>
  </Portal>
</Popover.Root>
