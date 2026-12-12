import { Progress } from '@ark-ui/react/progress'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/progress.module.css'

export const Controlled = () => {
  const [value, setValue] = useState<number | null>(42)

  return (
    <div className="stack">
      <button className={button.Root} onClick={() => setValue(50)}>
        Set to 50
      </button>
      <Progress.Root className={styles.Root} value={value}>
        <Progress.Label className={styles.Label}>Label</Progress.Label>
        <Progress.ValueText className={styles.ValueText} />
        <Progress.Track className={styles.Track}>
          <Progress.Range className={styles.Range} />
        </Progress.Track>
      </Progress.Root>
    </div>
  )
}
