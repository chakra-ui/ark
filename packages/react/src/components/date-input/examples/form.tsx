import { DateInput } from '@ark-ui/react/date-input'
import { getLocalTimeZone, today } from '@internationalized/date'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/date-input.module.css'

const now = today(getLocalTimeZone())

export const Form = () => {
  const [submitted, setSubmitted] = useState<Record<string, FormDataEntryValue> | null>(null)

  return (
    <form
      className={styles.Form}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(Object.fromEntries(new FormData(event.currentTarget)))
      }}
      onReset={() => setSubmitted(null)}
    >
      <DateInput.Root className={styles.Root} name="birthDate" required max={now}>
        <DateInput.Label className={styles.Label}>Date of birth</DateInput.Label>
        <DateInput.Control className={styles.Control}>
          <DateInput.SegmentGroup className={styles.SegmentGroup}>
            <DateInput.SegmentContext>
              {(segment) => <DateInput.Segment className={styles.Segment} segment={segment} />}
            </DateInput.SegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <DateInput.HiddenInput />
      </DateInput.Root>

      <DateInput.Root className={styles.Root} name="passportExpiry" required min={now}>
        <DateInput.Label className={styles.Label}>Passport expiry</DateInput.Label>
        <DateInput.Control className={styles.Control}>
          <DateInput.SegmentGroup className={styles.SegmentGroup}>
            <DateInput.SegmentContext>
              {(segment) => <DateInput.Segment className={styles.Segment} segment={segment} />}
            </DateInput.SegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <DateInput.HiddenInput />
      </DateInput.Root>

      <div className={styles.Actions}>
        <button className={button.Root} data-variant="solid" type="submit">
          Save traveler
        </button>
        <button className={button.Root} type="reset">
          Reset
        </button>
      </div>
      {submitted && <output>{JSON.stringify(submitted)}</output>}
    </form>
  )
}
