import { DateInput } from '@ark-ui/solid/date-input'
import styles from 'styles/date-input.module.css'

export const HourCycle = () => (
  <DateInput.Root class={styles.Root} locale="en-US" granularity="minute" hourCycle={24}>
    <DateInput.Label class={styles.Label}>Departure</DateInput.Label>
    <DateInput.Control class={styles.Control}>
      <DateInput.SegmentGroup class={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {(segment) => <DateInput.Segment class={styles.Segment} segment={segment} />}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
  </DateInput.Root>
)
