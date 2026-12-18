<script lang="ts">
  import { DatePicker, parseDate } from '@ark-ui/svelte/date-picker'
</script>

<DatePicker.Root
  min={parseDate('2024-03-01')}
  max={parseDate('2025-10-31')}
  defaultFocusedValue={parseDate('2024-06-15')}
  inline
>
  <DatePicker.Content>
    <DatePicker.YearSelect />
    <DatePicker.MonthSelect />
  </DatePicker.Content>
</DatePicker.Root>
