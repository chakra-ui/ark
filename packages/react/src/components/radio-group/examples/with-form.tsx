import { Fieldset } from '@ark-ui/react/fieldset'
import { RadioGroup } from '@ark-ui/react/radio-group'
import { useState } from 'react'
import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/radio-group.module.css'

const lengths = [
  { value: '15', label: '15 min · quick question' },
  { value: '30', label: '30 min · product demo' },
  { value: '60', label: '60 min · onboarding session' },
]

export const WithForm = () => {
  const [invalid, setInvalid] = useState(false)
  const [booked, setBooked] = useState<string | null>(null)

  return (
    <form
      className="stack"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const length = new FormData(event.currentTarget).get('length')
        setInvalid(!length)
        setBooked(length ? `Booked a ${length} min call` : null)
      }}
      onReset={() => {
        setInvalid(false)
        setBooked(null)
      }}
    >
      <Fieldset.Root className={fieldset.Root} invalid={invalid}>
        <Fieldset.Legend className={fieldset.Legend}>Meeting length</Fieldset.Legend>
        <RadioGroup.Root className={styles.Root} name="length" required onValueChange={() => setInvalid(false)}>
          {lengths.map((length) => (
            <RadioGroup.Item className={styles.Item} key={length.value} value={length.value}>
              <RadioGroup.ItemControl className={styles.ItemControl} />
              <RadioGroup.ItemText className={styles.ItemText}>{length.label}</RadioGroup.ItemText>
              <RadioGroup.ItemHiddenInput />
            </RadioGroup.Item>
          ))}
        </RadioGroup.Root>
        <Fieldset.ErrorText className={fieldset.ErrorText}>Choose how long you need.</Fieldset.ErrorText>
      </Fieldset.Root>
      <div className="hstack">
        <button className={button.Root} type="submit">
          Book call
        </button>
        <button className={button.Root} type="reset">
          Reset
        </button>
      </div>
      {booked && <output>{booked}</output>}
    </form>
  )
}
