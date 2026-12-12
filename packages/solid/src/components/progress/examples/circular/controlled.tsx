import { Progress } from '@ark-ui/solid/progress'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/progress-circular.module.css'

export const Controlled = () => {
  const [value, setValue] = createSignal<number | null>(42)

  return (
    <div class="stack">
      <button class={button.Root} onClick={() => setValue(50)}>
        Set to 50
      </button>
      <Progress.Root class={styles.Root} value={value()}>
        <div class={styles.CircleContainer}>
          <Progress.Circle class={styles.Circle}>
            <Progress.CircleTrack class={styles.CircleTrack} />
            <Progress.CircleRange class={styles.CircleRange} />
          </Progress.Circle>
          <Progress.ValueText class={styles.ValueText} />
        </div>
      </Progress.Root>
    </div>
  )
}
