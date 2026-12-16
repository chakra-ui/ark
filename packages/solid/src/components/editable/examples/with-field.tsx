import { Editable } from '@ark-ui/solid/editable'
import { Field } from '@ark-ui/solid/field'
import { createSignal } from 'solid-js'
import field from 'styles/field.module.css'
import styles from 'styles/editable.module.css'

export const WithField = () => {
  const [value, setValue] = createSignal('')

  return (
    <Field.Root class={field.Root}>
      <Field.Label class={field.Label}>Bio</Field.Label>
      <Editable.Root getValueText={() => value()} onCommit={(details) => setValue(details.text)}>
        <div class={styles.Area}>
          <Editable.Input class={styles.Input} placeholder="Enter your bio" />
          <Editable.Preview class={styles.Preview}>{value() || 'Enter your bio'}</Editable.Preview>
        </div>
      </Editable.Root>
      <Field.HelperText class={field.HelperText}>Click to edit your bio</Field.HelperText>
      <Field.ErrorText class={field.ErrorText}>Bio is required</Field.ErrorText>
    </Field.Root>
  )
}
