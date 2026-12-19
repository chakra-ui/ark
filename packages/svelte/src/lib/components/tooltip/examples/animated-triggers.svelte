<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { Tooltip } from '@ark-ui/svelte/tooltip'
  import { BoldIcon, ItalicIcon, StrikethroughIcon, UnderlineIcon } from 'lucide-svelte'
  import styles from 'styles/tooltip.module.css'

  const tools = [
    { value: 'bold', label: 'Bold', icon: BoldIcon },
    { value: 'italic', label: 'Italic text', icon: ItalicIcon },
    { value: 'underline', label: 'Underline the selected text', icon: UnderlineIcon },
    { value: 'strikethrough', label: 'Strikethrough', icon: StrikethroughIcon },
  ]
</script>

<Tooltip.Root>
  <div class={styles.Toolbar}>
    {#each tools as tool (tool.value)}
      <Tooltip.Trigger value={tool.value} class={styles.ToolbarButton} aria-label={tool.label}>
        <tool.icon />
      </Tooltip.Trigger>
    {/each}
  </div>
  <Portal>
    <Tooltip.Positioner class={styles.AnimatedPositioner}>
      <Tooltip.Viewport class={styles.Viewport}>
        {#each tools as tool (tool.value)}
          <Tooltip.Content value={tool.value} class={styles.ViewportContent}>
            {tool.label}
          </Tooltip.Content>
        {/each}
      </Tooltip.Viewport>
    </Tooltip.Positioner>
  </Portal>
</Tooltip.Root>
