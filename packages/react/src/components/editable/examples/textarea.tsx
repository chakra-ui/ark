import { Editable } from '@ark-ui/react/editable'
import { useState } from 'react'
import styles from 'styles/editable.module.css'

export const Textarea = () => {
  const [value, setValue] = useState(
    'Ark UI is a headless component library for building reusable, scalable design systems.',
  )

  return (
    <Editable.Root activationMode="dblclick" getValueText={() => value} onCommit={(details) => setValue(details.text)}>
      <div className={styles.Root}>
        <span className={styles.Label}>Description</span>
        <div className={styles.Area}>
          <Editable.Input
            className={styles.Textarea}
            aria-label="Description"
            placeholder="Enter a description..."
            render={<textarea />}
          />
          <Editable.Preview className={styles.Textarea}>{value || 'Enter a description...'}</Editable.Preview>
        </div>
        <div className={styles.HelperText}>Press Cmd + Enter to save</div>
      </div>
    </Editable.Root>
  )
}
