<script lang="ts">
  import { createLocalStorage, useStorage } from '@ark-ui/svelte/storage'
  import button from 'styles/button.module.css'
  import styles from 'styles/storage.module.css'

  const announcement = createLocalStorage({ key: 'ark-demo:shortcuts-banner-dismissed', defaultValue: false })

  const dismissed = useStorage({ storage: announcement })
</script>

{#if dismissed.value()}
  <button class={button.Root} onclick={() => dismissed.remove()}>Show the announcement again</button>
{:else}
  <div class={styles.Banner}>
    <p>
      <strong>New:</strong>
       press ⌘K to search from anywhere.
    </p>
    <button class={button.Root} onclick={() => dismissed.set(true)}>Dismiss</button>
  </div>
{/if}
