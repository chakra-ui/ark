<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'
  import styles from 'styles/field.module.css'
  import { z } from 'zod'

  const passwordSchema = z
    .string()
    .min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'One uppercase letter')
    .regex(/[0-9]/, 'One number')
</script>

<Field.Root
  class={styles.Root}
  required
  validationMode="onChange"
  validate={({ value }) => passwordSchema.safeParse(value).error?.issues.map((issue) => issue.message)}
>
  <Field.Label class={styles.Label}>Password</Field.Label>
  <Field.Input class={styles.Input} type="password" />
  <Field.Context>
    {#snippet render(field)}
      <Field.ErrorText class={styles.ErrorText}>
        {#each field?.()?.errors ?? [] as error (error)}
          <div>{error}</div>
        {/each}
      </Field.ErrorText>
    {/snippet}
  </Field.Context>
</Field.Root>
