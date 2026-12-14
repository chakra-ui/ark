<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { onMount, tick } from 'svelte'

  let { items, onready }: { items: string[]; onready: () => void } = $props()
  let el: HTMLElement | undefined = $state()

  onMount(() => {
    tick().then(onready)
  })
</script>

<Portal><span bind:this={el} data-testid="portal-content">{items.length} items</span></Portal>
