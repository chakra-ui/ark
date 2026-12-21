<script lang="ts">
  import { Toolbar } from '@ark-ui/svelte/toolbar'
  import { EraserIcon, MousePointer2Icon, PenIcon, SquareIcon } from 'lucide-svelte'
  import styles from 'styles/toolbar.module.css'

  const tools = [
    { value: 'select', label: 'Select', icon: MousePointer2Icon },
    { value: 'pen', label: 'Pen', icon: PenIcon },
    { value: 'shape', label: 'Shape', icon: SquareIcon },
    { value: 'eraser', label: 'Eraser', icon: EraserIcon },
  ]

  let tool = $state('select')
  const label = $derived(tools.find((t) => t.value === tool)?.label)
</script>

<div class={styles.Canvas}>
  <Toolbar.Root class={styles.Root} orientation="vertical" aria-label="Drawing tools">
    {#each tools as item (item.value)}
      <Toolbar.Item
        value={item.value}
        class={styles.Item}
        aria-label={item.label}
        aria-pressed={tool === item.value}
        onclick={() => (tool = item.value)}
      >
        <item.icon />
      </Toolbar.Item>
    {/each}
  </Toolbar.Root>
  <p class={styles.Preview}>Tool: {label}</p>
</div>
