import { Editable } from '@ark-ui/react/editable'
import { useState } from 'react'
import styles from 'styles/editable.module.css'

export const DoubleClick = () => {
  const [value, setValue] = useState('Double-click to edit')

  return (
    <Editable.Root activationMode="dblclick" getValueText={() => value} onCommit={(details) => setValue(details.text)}>
      <div className={styles.Root}>
        <span className={styles.Label}>Title</span>
        <div className={styles.Area}>
          <Editable.Input className={styles.Input} aria-label="Title" />
          <Editable.Preview className={styles.Preview}>{value}</Editable.Preview>
        </div>
      </div>
    </Editable.Root>
  )
}
