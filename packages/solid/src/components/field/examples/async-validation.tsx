import { Field } from '@ark-ui/solid/field'
import { Show } from 'solid-js'
import styles from 'styles/field.module.css'

const takenUsernames = ['admin', 'ark', 'zag']

const checkUsername = (value: string) =>
  new Promise<string | undefined>((resolve) => {
    setTimeout(() => resolve(takenUsernames.includes(value.toLowerCase()) ? 'Username is taken' : undefined), 500)
  })

export const AsyncValidation = () => (
  <Field.Root class={styles.Root} required validationMode="onChange" validate={({ value }) => checkUsername(value)}>
    <Field.Label class={styles.Label}>Username</Field.Label>
    <Field.Input class={styles.Input} placeholder="Try admin" />
    <Field.Context>
      {(field) => (
        <Show
          when={field().validating}
          fallback={<Field.ErrorText class={styles.ErrorText}>{field().errors[0]}</Field.ErrorText>}
        >
          <Field.HelperText class={styles.HelperText}>Checking availability...</Field.HelperText>
        </Show>
      )}
    </Field.Context>
  </Field.Root>
)
