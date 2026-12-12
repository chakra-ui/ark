import { Progress, useProgress } from '@ark-ui/solid/progress'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/progress-circular.module.css'

export const RootProvider = () => {
  const [value, setValue] = createSignal<number | null>(42)
  const progress = useProgress(() => ({ value: value() }))

  return (
    <div class="stack">
      <button class={button.Root} onClick={() => setValue(100)}>
        Set to Max
      </button>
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
  )
}
