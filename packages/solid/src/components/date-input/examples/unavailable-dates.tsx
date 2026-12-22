import { DateInput } from '@ark-ui/solid/date-input'
import { type DateValue, parseDate } from '@internationalized/date'
import { Show } from 'solid-js'
import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'

const holidays: DateValue[] = [parseDate('2026-12-25'), parseDate('2027-01-01')]

export const UnavailableDates = () => (
  <DateInput.Root
    class={styles.Root}
    defaultValue={[parseDate('2026-12-24')]}
    unavailable={[{ weekday: [0, 6] }, ...holidays]}
  >
    <DateInput.Label class={styles.Label}>Delivery date</DateInput.Label>
    <DateInput.Control class={styles.Control}>
      <DateInput.SegmentGroup class={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {(segment) => <DateInput.Segment class={styles.Segment} segment={segment} />}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
    <DateInput.Context>
      {(dateInput) => (
        <Show
          when={dateInput().invalid}
          fallback={<span class={field.HelperText}>Weekdays only, excluding public holidays.</span>}
        >
          <span class={field.ErrorText}>We don’t deliver on weekends or public holidays.</span>
        </Show>
      )}
    </DateInput.Context>
  </DateInput.Root>
)
