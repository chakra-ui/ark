import { Field } from '@ark-ui/react/field'
import styles from 'styles/field.module.css'
import { z } from 'zod'

const passwordSchema = z
  .string()
  .min(8, 'At least 8 characters')
  .regex(/[A-Z]/, 'One uppercase letter')
  .regex(/[0-9]/, 'One number')

export const SchemaValidation = () => (
  <Field.Root
    className={styles.Root}
    required
    validationMode="onChange"
    validate={({ value }) => passwordSchema.safeParse(value).error?.issues.map((issue) => issue.message)}
  >
    <Field.Label className={styles.Label}>Password</Field.Label>
    <Field.Input className={styles.Input} type="password" />
    <Field.Context>
      {(field) => (
        <Field.ErrorText className={styles.ErrorText}>
          {field.errors.map((error) => (
            <div key={error}>{error}</div>
          ))}
        </Field.ErrorText>
      )}
    </Field.Context>
  </Field.Root>
)
