import { Progress, useProgress } from '@ark-ui/react/progress'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/progress-circular.module.css'

export const RootProvider = () => {
  const [value, setValue] = useState<number | null>(42)
  const progress = useProgress({ value })

  return (
    <div className="stack">
      <button className={button.Root} onClick={() => setValue(100)}>
        Set to Max
      </button>
      <Progress.RootProvider className={styles.Root} value={progress}>
        <div className={styles.CircleContainer}>
          <Progress.Circle className={styles.Circle}>
            <Progress.CircleTrack className={styles.CircleTrack} />
            <Progress.CircleRange className={styles.CircleRange} />
          </Progress.Circle>
          <Progress.ValueText className={styles.ValueText} />
        </div>
      </Progress.RootProvider>
    </div>
  )
}
