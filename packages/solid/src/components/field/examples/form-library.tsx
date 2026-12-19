import { Field } from '@ark-ui/solid/field'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/field.module.css'

const validateUsername = (value: string) => (value.trim().length < 3 ? 'Use at least 3 characters' : undefined)

export const FormLibrary = () => {
  const [value, setValue] = createSignal('')
  const [touched, setTouched] = createSignal(false)
  const [error, setError] = createSignal<string | undefined>()

  const validate = () => {
    const nextError = validateUsername(value())
    setTouched(true)
    setError(nextError)
    return !nextError
  }

  return (
    <form
      class="stack"
      novalidate
      onSubmit={(event) => {
        event.preventDefault()
        if (validate()) window.alert(JSON.stringify({ username: value() }))
      }}
    >
      <Field.Root class={styles.Root} required invalid={!!error()} dirty={value() !== ''} touched={touched()}>
        <Field.Label class={styles.Label}>Username</Field.Label>
        <Field.Input
          class={styles.Input}
          name="username"
          value={value()}
          onInput={(event) => setValue(event.currentTarget.value)}
          onBlur={validate}
        />
        <Field.HelperText class={styles.HelperText}>Validated on blur</Field.HelperText>
        <Field.ErrorText class={styles.ErrorText}>{error()}</Field.ErrorText>
      </Field.Root>
      <button type="submit" class={button.Root}>
        Submit
      </button>
    </form>
  )
}
