<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { Field, type FieldRootProps } from '@ark-ui/svelte/field'

  let props: FieldRootProps = $props()
</script>

<Field.Root {...props}>
  <Field.Label>Trip dates</Field.Label>
  <DatePicker.Root selectionMode="range">
    <DatePicker.Control>
      <DatePicker.Input index={0} />
      <DatePicker.Input index={1} />
      <DatePicker.Trigger>Open calendar</DatePicker.Trigger>
    </DatePicker.Control>
  </DatePicker.Root>
  <Field.HelperText>Additional Info</Field.HelperText>
  <Field.ErrorText>Error Info</Field.ErrorText>
</Field.Root>
