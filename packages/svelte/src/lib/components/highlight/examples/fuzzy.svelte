<script lang="ts">
  import { HighlightFuzzy } from '@ark-ui/svelte/highlight'
  import field from 'styles/field.module.css'
  import styles from 'styles/highlight.module.css'

  const branches = ['main', 'feat/billing-portal', 'fix/login-redirect', 'chore/upgrade-deps', 'feat/dark-mode-toggle']

  let query = $state('fxlg')
</script>

<div class={styles.Root}>
  <input
    class={field.Input}
    type="text"
    aria-label="Filter branches"
    placeholder="Filter branches..."
    bind:value={query}
  />
  <ul class={styles.List}>
    {#each branches as branch (branch)}
      <li><HighlightFuzzy text={branch} {query} /></li>
    {/each}
  </ul>
</div>
