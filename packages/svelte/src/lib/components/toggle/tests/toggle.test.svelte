<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'

  const props: Toggle.RootProps = $props()
</script>

<Toggle.Root aria-label="Bold" {...props}>
  <Toggle.Indicator>
    {#snippet fallback()}
      <span>Off</span>
    {/snippet}
    <span>On</span>
  </Toggle.Indicator>
</Toggle.Root>
