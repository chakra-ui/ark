import { Field } from '@ark-ui/solid/field'
import { For } from 'solid-js'
import styles from 'styles/field.module.css'
import { z } from 'zod'

const passwordSchema = z
  .string()
  .min(8, 'At least 8 characters')
  .regex(/[A-Z]/, 'One uppercase letter')
  .regex(/[0-9]/, 'One number')

export const SchemaValidation = () => (
  <Field.Root
    class={styles.Root}
    required
    validationMode="onChange"
    validate={({ value }) => passwordSchema.safeParse(value).error?.issues.map((issue) => issue.message)}
  >
    <Field.Label class={styles.Label}>Password</Field.Label>
    <Field.Input class={styles.Input} type="password" />
    <Field.Context>
      {(field) => (
        <Field.ErrorText class={styles.ErrorText}>
          <For each={field().errors}>{(error) => <div>{error}</div>}</For>
        </Field.ErrorText>
      )}
    </Field.Context>
  </Field.Root>
)
