<script lang="ts">
  import type { Optional } from '$lib/types'
  import { NumberFlow, type UseNumberFlowProps, useNumberFlow } from '../index.ts'

  const props: Optional<UseNumberFlowProps, 'id'> = $props()
  const id = $props.id()
  let value = $state(props.value)
  const numberFlow = useNumberFlow(() => ({ ...props, id, value }))
</script>

<NumberFlow.RootProvider value={numberFlow}>
  <NumberFlow.Segments />
  <NumberFlow.HiddenValueText />
</NumberFlow.RootProvider>
<button type="button" onclick={() => (value = 13.5)}>Update</button>
