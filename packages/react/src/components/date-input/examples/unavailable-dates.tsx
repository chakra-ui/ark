import { DateInput } from '@ark-ui/react/date-input'
import { type DateValue, parseDate } from '@internationalized/date'
import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'

const holidays: DateValue[] = [parseDate('2026-12-25'), parseDate('2027-01-01')]

export const UnavailableDates = () => (
  <DateInput.Root
    className={styles.Root}
    defaultValue={[parseDate('2026-12-24')]}
    unavailable={[{ weekday: [0, 6] }, ...holidays]}
  >
    <DateInput.Label className={styles.Label}>Delivery date</DateInput.Label>
    <DateInput.Control className={styles.Control}>
      <DateInput.SegmentGroup className={styles.SegmentGroup}>
        <DateInput.SegmentContext>
          {(segment) => <DateInput.Segment className={styles.Segment} segment={segment} />}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
    <DateInput.Context>
      {(dateInput) =>
        dateInput.invalid ? (
          <span className={field.ErrorText}>We don’t deliver on weekends or public holidays.</span>
        ) : (
          <span className={field.HelperText}>Weekdays only, excluding public holidays.</span>
        )
      }
    </DateInput.Context>
  </DateInput.Root>
)
