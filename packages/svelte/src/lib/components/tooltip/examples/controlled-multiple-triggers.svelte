<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { Tooltip } from '@ark-ui/svelte/tooltip'
  import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/tooltip.module.css'

  const tools = [
    { id: 'bold', label: 'Bold', icon: BoldIcon },
    { id: 'italic', label: 'Italic', icon: ItalicIcon },
    { id: 'underline', label: 'Underline', icon: UnderlineIcon },
  ]

  let open = $state(false)
  let triggerValue = $state<string | null>(null)
  const activeTool = $derived(tools.find((tool) => tool.id === triggerValue))
</script>

<Tooltip.Root
  {open}
  onOpenChange={(e) => (open = e.open)}
  {triggerValue}
  onTriggerValueChange={(e) => (triggerValue = e.value)}
>
  <div class={button.Group}>
    <div class={styles.Toolbar}>
      {#each tools as tool (tool.id)}
        <Tooltip.Trigger value={tool.id} class={styles.ToolbarButton} aria-label={tool.label}>
          <tool.icon />
        </Tooltip.Trigger>
      {/each}
    </div>
    <button
      type="button"
      class={button.Root}
      onclick={() => {
        triggerValue = 'underline'
        open = true
      }}
    >
      Show Underline hint
    </button>
  </div>
  <Portal>
    <Tooltip.Positioner class={styles.Positioner}>
      <Tooltip.Content class={styles.Content}>{activeTool?.label}</Tooltip.Content>
    </Tooltip.Positioner>
  </Portal>
</Tooltip.Root>
