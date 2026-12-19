import { DateInput } from '@ark-ui/react/date-input'
import styles from 'styles/date-input.module.css'

export const TimeOnly = () => (
  <DateInput.Root className={styles.Root} granularity="minute" maxGranularity="hour" hourCycle={24}>
    <DateInput.Label className={styles.Label}>Time</DateInput.Label>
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
