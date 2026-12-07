<script lang="ts">
  import { DatePicker, type DatePickerRootProps } from '@ark-ui/svelte/date-picker'
  import { Field, type FieldRootProps } from '@ark-ui/svelte/field'

  const { datePickerProps, ...fieldProps }: FieldRootProps & { datePickerProps?: Partial<DatePickerRootProps> } =
    $props()
</script>

<Field.Root {...fieldProps}>
  <Field.Label>Label</Field.Label>
  <DatePicker.Root {...datePickerProps}>
    <DatePicker.Control>
      <DatePicker.Input />
      {#if datePickerProps?.selectionMode === 'range'}
        <DatePicker.Input index={1} />
      {/if}
      <DatePicker.Trigger>📅</DatePicker.Trigger>
    </DatePicker.Control>
  </DatePicker.Root>
  <Field.HelperText>Additional Info</Field.HelperText>
  <Field.ErrorText>Error Info</Field.ErrorText>
</Field.Root>
