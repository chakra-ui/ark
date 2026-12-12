import { Editable } from '@ark-ui/react/editable'
import { Field } from '@ark-ui/react/field'
import { useState } from 'react'
import field from 'styles/field.module.css'
import styles from 'styles/editable.module.css'

export const WithField = () => {
  const [value, setValue] = useState('')

  return (
    <Field.Root className={field.Root}>
      <Field.Label className={field.Label}>Bio</Field.Label>
      <Editable.Root getValueText={() => value} onCommit={(details) => setValue(details.text)}>
        <div className={styles.Area}>
          <Editable.Input className={styles.Input} placeholder="Enter your bio" />
          <Editable.Preview className={styles.Preview}>{value || 'Enter your bio'}</Editable.Preview>
        </div>
      </Editable.Root>
      <Field.HelperText className={field.HelperText}>Click to edit your bio</Field.HelperText>
      <Field.ErrorText className={field.ErrorText}>Bio is required</Field.ErrorText>
    </Field.Root>
  )
}
