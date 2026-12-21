<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { Tooltip } from '@ark-ui/svelte/tooltip'
  import styles from 'styles/tooltip.module.css'

  let title = $state('')
  let published = $state(false)
  const blocked = $derived(title.trim() === '')
</script>

<div class={styles.Publish}>
  <input
    class={styles.TitleInput}
    placeholder="Post title"
    aria-label="Post title"
    bind:value={title}
    oninput={() => (published = false)}
  />
  <Tooltip.Root disabled={!blocked}>
    <Tooltip.Trigger
      class={styles.Trigger}
      aria-disabled={blocked}
      onclick={() => {
        if (!blocked) published = true
      }}
    >
      {published ? 'Published' : 'Publish'}
    </Tooltip.Trigger>
    <Portal>
      <Tooltip.Positioner class={styles.Positioner}>
        <Tooltip.Content class={styles.Content}>Add a title before publishing</Tooltip.Content>
      </Tooltip.Positioner>
    </Portal>
  </Tooltip.Root>
</div>
