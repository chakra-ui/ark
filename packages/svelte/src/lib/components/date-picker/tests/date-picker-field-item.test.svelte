<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { Field } from '@ark-ui/svelte/field'
</script>

<Field.Root>
  <Field.Label>Trip</Field.Label>
  <Field.Item value="start">
    <Field.Label>Departure</Field.Label>
    <DatePicker.Root>
      <DatePicker.Input />
    </DatePicker.Root>
  </Field.Item>
</Field.Root>
