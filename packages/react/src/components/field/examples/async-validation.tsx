import { Field } from '@ark-ui/react/field'
import styles from 'styles/field.module.css'

const takenUsernames = ['admin', 'ark', 'zag']

const checkUsername = (value: string) =>
  new Promise<string | undefined>((resolve) => {
    setTimeout(() => resolve(takenUsernames.includes(value.toLowerCase()) ? 'Username is taken' : undefined), 500)
  })

export const AsyncValidation = () => (
  <Field.Root className={styles.Root} required validationMode="onChange" validate={({ value }) => checkUsername(value)}>
    <Field.Label className={styles.Label}>Username</Field.Label>
    <Field.Input className={styles.Input} placeholder="Try admin" />
    <Field.Context>
      {(field) =>
        field.validating ? (
          <Field.HelperText className={styles.HelperText}>Checking availability...</Field.HelperText>
        ) : (
          <Field.ErrorText className={styles.ErrorText}>{field.errors[0]}</Field.ErrorText>
        )
      }
    </Field.Context>
  </Field.Root>
)
