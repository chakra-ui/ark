import { DateInput } from '@ark-ui/solid/date-input'
import styles from 'styles/date-input.module.css'

export const TimeOnly = () => (
  <DateInput.Root class={styles.Root} granularity="minute" maxGranularity="hour" hourCycle={24}>
    <DateInput.Label class={styles.Label}>Time</DateInput.Label>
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
