import { DateInput } from '@ark-ui/react/date-input'
import styles from 'styles/date-input.module.css'

export const HourCycle = () => (
  <DateInput.Root className={styles.Root} locale="en-US" granularity="minute" hourCycle={24}>
    <DateInput.Label className={styles.Label}>Departure</DateInput.Label>
    <DateInput.Control className={styles.Control}>
      <DateInput.SegmentGroup className={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {(segment) => <DateInput.Segment className={styles.Segment} segment={segment} />}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
  </DateInput.Root>
)
