<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import styles from 'styles/editable.module.css'

  let value = $state('Hello World')
</script>

<Editable.Root getValueText={() => value} onCommit={(details) => (value = details.text)}>
  <div class={styles.Root}>
    <span class={styles.Label}>Title</span>
    <div class={styles.Area}>
      <Editable.Input class={styles.Input} aria-label="Title" placeholder="Enter text..." />
      <Editable.Preview class={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
    </div>
  </div>
</Editable.Root>
