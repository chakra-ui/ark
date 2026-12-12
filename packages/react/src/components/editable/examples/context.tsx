import { Editable } from '@ark-ui/react/editable'
import { useState } from 'react'
import styles from 'styles/editable.module.css'

export const Context = () => {
  const [value, setValue] = useState('Hello World')

  return (
    <Editable.Root getValueText={() => value} onCommit={(details) => setValue(details.text)}>
      <div className={styles.Root}>
        <span className={styles.Label}>Title</span>
        <div className={styles.Area}>
          <Editable.Input className={styles.Input} aria-label="Title" placeholder="Enter text..." />
          <Editable.Preview className={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
        </div>
        <Editable.Context>
          {(editable) => (
            <span className={styles.HelperText}>
              {editable.editing ? 'Enter to save, Esc to cancel' : 'Click the text to edit'}
            </span>
          )}
        </Editable.Context>
      </div>
    </Editable.Root>
  )
}
