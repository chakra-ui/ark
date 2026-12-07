<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { Fieldset, type FieldsetRootProps } from '@ark-ui/svelte/fieldset'

  const props: FieldsetRootProps = $props()
</script>

<Fieldset.Root {...props}>
  <Fieldset.Legend>Legend</Fieldset.Legend>
  <DatePicker.Root>
    <DatePicker.Label>Label</DatePicker.Label>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger>📅</DatePicker.Trigger>
    </DatePicker.Control>
  </DatePicker.Root>
</Fieldset.Root>
