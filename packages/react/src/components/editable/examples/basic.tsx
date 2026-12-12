import { Editable } from '@ark-ui/react/editable'
import { useState } from 'react'
import styles from 'styles/editable.module.css'

export const Basic = () => {
  const [value, setValue] = useState('Hello World')

  return (
    <Editable.Root getValueText={() => value} onCommit={(details) => setValue(details.text)}>
      <div className={styles.Root}>
        <span className={styles.Label}>Title</span>
        <div className={styles.Area}>
          <Editable.Input className={styles.Input} aria-label="Title" placeholder="Enter text..." />
          <Editable.Preview className={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
        </div>
      </div>
    </Editable.Root>
  )
}
