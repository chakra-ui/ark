<script lang="ts">
  import { FocusTrap, type FocusTrapProps } from '@ark-ui/svelte/focus-trap'

  const props: FocusTrapProps = $props()

  let disabled = $state(true)
</script>

<button type="button" onclick={() => (disabled = false)}>Outside</button>
<FocusTrap {...props} {disabled}>
  <button type="button">Inside</button>
  <button type="button" onclick={() => (disabled = true)}>Release</button>
</FocusTrap>
