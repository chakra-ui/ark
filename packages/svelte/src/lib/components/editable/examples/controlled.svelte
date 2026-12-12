<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import button from 'styles/button.module.css'
  import styles from 'styles/editable.module.css'

  let value = $state('Hello World')
  let editingValue = $state<string | null>(null)
</script>

<div class="stack">
  <Editable.Root bind:editingValue getValueText={() => value} onCommit={(details) => (value = details.text)}>
    <div class={styles.Root}>
      <span class={styles.Label}>Title</span>
      <div class={styles.Area}>
        <Editable.Input class={styles.Input} aria-label="Title" placeholder="Enter text..." />
        <Editable.Preview class={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
      </div>
    </div>
  </Editable.Root>
  <button type="button" class={button.Root} disabled={editingValue !== null} onclick={() => (editingValue = '')}>
    Start editing
  </button>
</div>
