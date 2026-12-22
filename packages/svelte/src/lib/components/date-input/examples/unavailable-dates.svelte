<script lang="ts">
  import { DateInput } from '@ark-ui/svelte/date-input'
  import { type DateValue, parseDate } from '@internationalized/date'
  import field from 'styles/field.module.css'
  import styles from 'styles/date-input.module.css'

  const holidays: DateValue[] = [parseDate('2026-12-25'), parseDate('2027-01-01')]
</script>

<DateInput.Root
  class={styles.Root}
  defaultValue={[parseDate('2026-12-24')]}
  unavailable={[{ weekday: [0, 6] }, ...holidays]}
>
  <DateInput.Label class={styles.Label}>Delivery date</DateInput.Label>
  <DateInput.Control class={styles.Control}>
    <DateInput.SegmentGroup class={styles.SegmentGroup}>
      <DateInput.SegmentContext>
        {#snippet render(segment)}
          <DateInput.Segment class={styles.Segment} {segment} />
        {/snippet}
      </DateInput.SegmentContext>
    </DateInput.SegmentGroup>
  </DateInput.Control>
  <DateInput.HiddenInput />
  <DateInput.Context>
    {#snippet render(dateInput)}
      {#if dateInput().invalid}
        <span class={field.ErrorText}>We don’t deliver on weekends or public holidays.</span>
      {:else}
        <span class={field.HelperText}>Weekdays only, excluding public holidays.</span>
      {/if}
    {/snippet}
  </DateInput.Context>
</DateInput.Root>
