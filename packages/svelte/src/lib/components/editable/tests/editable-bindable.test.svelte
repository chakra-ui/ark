<script lang="ts">
  import { Editable } from '../index.ts'

  let value = $state('Ark')
  let editingValue = $state<string | null>(null)
</script>

<Editable.Root bind:editingValue getValueText={() => value} onCommit={(details) => (value = details.text)}>
  <Editable.Input aria-label="Name" />
  <Editable.Preview>{value}</Editable.Preview>
  <Editable.Context>
    {#snippet render(editable)}
      <button type="button" onclick={() => editable().edit()}>Edit</button>
    {/snippet}
  </Editable.Context>
</Editable.Root>
<output data-testid="editing">{String(editingValue)}</output>
<button type="button" onclick={() => (editingValue = null)}>stop</button>
