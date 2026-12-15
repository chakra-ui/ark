<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { onMount, tick } from 'svelte'

  let { items, onready }: { items: string[]; onready: () => void } = $props()

  onMount(() => {
    tick().then(onready)
  })
</script>

<Portal><span data-testid="portal-content">{items.length} items</span></Portal>
