<script lang="ts">
  import { EnvironmentProvider } from '@ark-ui/svelte/environment'
  import { Portal } from '@ark-ui/svelte/portal'

  let { shadowRoot }: { shadowRoot: ShadowRoot } = $props()
</script>

<EnvironmentProvider value={shadowRoot}>
  <Portal><span data-testid="portal-content">Portal content</span></Portal>
</EnvironmentProvider>
