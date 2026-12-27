<script lang="ts">
  import { DateInput } from '@ark-ui/svelte/date-input'
  import { Field } from '@ark-ui/svelte/field'
</script>

<Field.Root>
  <Field.Item value="start">
    <DateInput.Root>
      <DateInput.Label>Departure</DateInput.Label>
      <DateInput.SegmentGroup />
    </DateInput.Root>
  </Field.Item>
</Field.Root>
