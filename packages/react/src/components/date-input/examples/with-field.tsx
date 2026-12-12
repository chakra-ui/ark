import { DateInput } from '@ark-ui/react/date-input'
import { Field } from '@ark-ui/react/field'
import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'

export const WithField = () => (
  <Field.Root className={field.Root}>
    <Field.Label className={field.Label}>Trip dates</Field.Label>
    <DateInput.Root className={styles.Root} selectionMode="range">
      <DateInput.Control className={styles.Control}>
        <DateInput.SegmentGroup index={0} className={styles.SegmentGroup}>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment className={styles.Segment} segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
        <span>→</span>
        <DateInput.SegmentGroup index={1} className={styles.SegmentGroup}>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment className={styles.Segment} segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput index={0} />
      <DateInput.HiddenInput index={1} />
    </DateInput.Root>
    <Field.HelperText className={field.HelperText}>Pick the first and last day</Field.HelperText>
    <Field.ErrorText className={field.ErrorText}>Choose your trip dates</Field.ErrorText>
  </Field.Root>
)
