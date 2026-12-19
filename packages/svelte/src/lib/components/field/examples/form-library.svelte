<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'
  import { createForm } from '@tanstack/svelte-form'
  import button from 'styles/button.module.css'
  import styles from 'styles/field.module.css'

  const form = createForm(() => ({
    defaultValues: { username: '' },
    onSubmit: ({ value }) => window.alert(JSON.stringify(value)),
  }))
</script>

<form
  class="stack"
  novalidate
  onsubmit={(event) => {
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
    {#snippet children(field)}
      <Field.Root
        class={styles.Root}
        required
        invalid={!field.state.meta.isValid}
        dirty={field.state.meta.isDirty}
        touched={field.state.meta.isTouched}
      >
        <Field.Label class={styles.Label}>Username</Field.Label>
        <Field.Input
          class={styles.Input}
          name={field.name}
          value={field.state.value}
          oninput={(event) => field.handleChange(event.currentTarget.value)}
          onblur={field.handleBlur}
        />
        <Field.HelperText class={styles.HelperText}>Validated by TanStack Form on blur</Field.HelperText>
        <Field.ErrorText class={styles.ErrorText}>{field.state.meta.errors.join(', ')}</Field.ErrorText>
      </Field.Root>
    {/snippet}
  </form.Field>
  <button type="submit" class={button.Root}>Submit</button>
</form>
