import { DateInput } from '@ark-ui/solid/date-input'
import { getLocalTimeZone, today } from '@internationalized/date'
import { Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/date-input.module.css'

const now = today(getLocalTimeZone())

export const Form = () => {
  const [submitted, setSubmitted] = createSignal<Record<string, FormDataEntryValue> | null>(null)

  return (
    <form
      class={styles.Form}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(Object.fromEntries(new FormData(event.currentTarget)))
      }}
      onReset={() => setSubmitted(null)}
    >
      <DateInput.Root class={styles.Root} name="birthDate" required max={now}>
        <DateInput.Label class={styles.Label}>Date of birth</DateInput.Label>
        <DateInput.Control class={styles.Control}>
          <DateInput.SegmentGroup class={styles.SegmentGroup}>
            <DateInput.SegmentContext>
              {(segment) => <DateInput.Segment class={styles.Segment} segment={segment} />}
            </DateInput.SegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <DateInput.HiddenInput />
      </DateInput.Root>

      <DateInput.Root class={styles.Root} name="passportExpiry" required min={now}>
        <DateInput.Label class={styles.Label}>Passport expiry</DateInput.Label>
        <DateInput.Control class={styles.Control}>
          <DateInput.SegmentGroup class={styles.SegmentGroup}>
            <DateInput.SegmentContext>
              {(segment) => <DateInput.Segment class={styles.Segment} segment={segment} />}
            </DateInput.SegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <DateInput.HiddenInput />
      </DateInput.Root>

      <div class={styles.Actions}>
        <button class={button.Root} data-variant="solid" type="submit">
          Save traveler
        </button>
        <button class={button.Root} type="reset">
          Reset
        </button>
      </div>
      <Show when={submitted()}>{(values) => <output>{JSON.stringify(values())}</output>}</Show>
    </form>
  )
}
