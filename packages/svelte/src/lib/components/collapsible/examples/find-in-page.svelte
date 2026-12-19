<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { ChevronRightIcon } from 'lucide-svelte'
  import styles from 'styles/collapsible.module.css'
</script>

<Collapsible.Root class={styles.Root} hiddenUntilFound>
  <Collapsible.Trigger class={styles.Trigger}>
    Release notes
    <Collapsible.Indicator class={styles.Indicator}>
      <ChevronRightIcon />
    </Collapsible.Indicator>
  </Collapsible.Trigger>
  <Collapsible.Content class={styles.Content}>
    <div class={styles.Body}>
      This release adds keyboard shortcuts, faster search and a new dark theme. Press Ctrl+F or Cmd+F and search for
      "keyboard" to reveal this text.
    </div>
  </Collapsible.Content>
</Collapsible.Root>
