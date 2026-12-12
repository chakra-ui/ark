<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import styles from 'styles/editable.module.css'

  let value = $state('Ark UI is a headless component library for building reusable, scalable design systems.')
</script>

<Editable.Root activationMode="dblclick" getValueText={() => value} onCommit={(details) => (value = details.text)}>
  <div class={styles.Root}>
    <span class={styles.Label}>Description</span>
    <div class={styles.Area}>
      <Editable.Input class={styles.Textarea} aria-label="Description" placeholder="Enter a description...">
        {#snippet render(props)}
          <textarea {...props()}></textarea>
        {/snippet}
      </Editable.Input>
      <Editable.Preview class={styles.Textarea}>{value || 'Enter a description...'}</Editable.Preview>
    </div>
    <div class={styles.HelperText}>Press Cmd + Enter to save</div>
  </div>
</Editable.Root>
