<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'
  import styles from 'styles/field.module.css'

  const takenUsernames = ['admin', 'ark', 'zag']

  const checkUsername = (value: string) =>
    new Promise<string | undefined>((resolve) => {
      setTimeout(() => resolve(takenUsernames.includes(value.toLowerCase()) ? 'Username is taken' : undefined), 500)
    })
</script>

<Field.Root class={styles.Root} required validationMode="onChange" validate={({ value }) => checkUsername(value)}>
  <Field.Label class={styles.Label}>Username</Field.Label>
  <Field.Input class={styles.Input} placeholder="Try admin" />
  <Field.Context>
    {#snippet render(field)}
      {#if field?.()?.validating}
        <Field.HelperText class={styles.HelperText}>Checking availability...</Field.HelperText>
      {:else}
        <Field.ErrorText class={styles.ErrorText}>{field?.()?.errors[0]}</Field.ErrorText>
      {/if}
    {/snippet}
  </Field.Context>
</Field.Root>
