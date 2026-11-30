<script lang="ts">
  import { Swap } from '@ark-ui/svelte/swap'

  const props: Omit<Swap.RootProps, 'swap'> = $props()

  let swapped = $state(false)
</script>

<button type="button" aria-label="Toggle" onclick={() => (swapped = !swapped)}>
  <Swap.Root swap={swapped} data-testid="root" {...props}>
    <Swap.Indicator type="on">On</Swap.Indicator>
    <Swap.Indicator type="off">Off</Swap.Indicator>
  </Swap.Root>
</button>
