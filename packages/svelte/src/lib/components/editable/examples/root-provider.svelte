<script lang="ts">
  import { Editable, useEditable } from '@ark-ui/svelte/editable'
  import button from 'styles/button.module.css'
  import styles from 'styles/editable.module.css'

  let value = $state('Hello World')

  const id = $props.id()
  const editable = useEditable({
    id,
    getValueText: () => value,
    onCommit: (details) => (value = details.text),
  })
</script>

<div class="stack">
  <Editable.RootProvider value={editable}>
    <div class={styles.Root}>
      <span class={styles.Label}>Title</span>
      <div class={styles.Area}>
        <Editable.Input class={styles.Input} aria-label="Title" placeholder="Enter text..." />
        <Editable.Preview class={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
      </div>
    </div>
  </Editable.RootProvider>
  <button type="button" class={button.Root} disabled={editable().editing} onclick={() => editable().edit()}>
    Edit
  </button>
</div>
