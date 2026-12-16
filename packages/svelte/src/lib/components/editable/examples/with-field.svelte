<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import { Field } from '@ark-ui/svelte/field'
  import field from 'styles/field.module.css'
  import styles from 'styles/editable.module.css'

  let value = $state('')
</script>

<Field.Root class={field.Root}>
  <Field.Label class={field.Label}>Bio</Field.Label>
  <Editable.Root getValueText={() => value} onCommit={(details) => (value = details.text)}>
    <div class={styles.Area}>
      <Editable.Input class={styles.Input} placeholder="Enter your bio" />
      <Editable.Preview class={styles.Preview}>{value || 'Enter your bio'}</Editable.Preview>
    </div>
  </Editable.Root>
  <Field.HelperText class={field.HelperText}>Click to edit your bio</Field.HelperText>
  <Field.ErrorText class={field.ErrorText}>Bio is required</Field.ErrorText>
</Field.Root>
