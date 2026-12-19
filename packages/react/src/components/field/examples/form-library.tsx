import { Field } from '@ark-ui/react/field'
import { useForm } from '@tanstack/react-form'
import button from 'styles/button.module.css'
import styles from 'styles/field.module.css'

export const FormLibrary = () => {
  const form = useForm({
    defaultValues: { username: '' },
    onSubmit: ({ value }) => window.alert(JSON.stringify(value)),
  })

  return (
    <form
      className="stack"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        form.handleSubmit()
      }}
    >
      <form.Field
        name="username"
        validators={{
          onBlur: ({ value }) => (value.trim().length < 3 ? 'Use at least 3 characters' : undefined),
        }}
      >
        {(field) => (
          <Field.Root
            className={styles.Root}
            required
            invalid={!field.state.meta.isValid}
            dirty={field.state.meta.isDirty}
            touched={field.state.meta.isTouched}
          >
            <Field.Label className={styles.Label}>Username</Field.Label>
            <Field.Input
              className={styles.Input}
              name={field.name}
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
            />
            <Field.HelperText className={styles.HelperText}>Validated by TanStack Form on blur</Field.HelperText>
            <Field.ErrorText className={styles.ErrorText}>{field.state.meta.errors.join(', ')}</Field.ErrorText>
          </Field.Root>
        )}
      </form.Field>
      <button type="submit" className={button.Root}>
        Submit
      </button>
    </form>
  )
}
