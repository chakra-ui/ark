<script lang="ts">
  import { Progress, useProgress } from '@ark-ui/svelte/progress'
  import button from 'styles/button.module.css'
  import styles from 'styles/progress-circular.module.css'

  const id = $props.id()
  let value = $state<number | null>(42)
  const progress = useProgress(() => ({ id, value }))
</script>

<div class="stack">
  <button class={button.Root} onclick={() => (value = 100)}>Set to Max</button>
  <Progress.RootProvider class={styles.Root} value={progress}>
    <div class={styles.CircleContainer}>
      <Progress.Circle class={styles.Circle}>
        <Progress.CircleTrack class={styles.CircleTrack} />
        <Progress.CircleRange class={styles.CircleRange} />
      </Progress.Circle>
      <Progress.ValueText class={styles.ValueText} />
    </div>
  </Progress.RootProvider>
</div>
