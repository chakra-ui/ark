<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'

  let pressed = $state(false)
</script>

<button type="button" onclick={() => (pressed = true)}>set pressed</button>
<Toggle.Root aria-label="Favorite" bind:pressed />
<output data-testid="pressed">{String(pressed)}</output>
