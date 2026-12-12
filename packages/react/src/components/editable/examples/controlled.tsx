import { Editable } from '@ark-ui/react/editable'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

export const Controlled = () => {
  const [value, setValue] = useState('Hello World')
  const [editingValue, setEditingValue] = useState<string | null>(null)

  return (
    <div className="stack">
      <Editable.Root
        getValueText={() => value}
        onCommit={(details) => setValue(details.text)}
        editingValue={editingValue}
        onEditingValueChange={(details) => setEditingValue(details.editingValue)}
      >
        <div className={styles.Root}>
          <span className={styles.Label}>Title</span>
          <div className={styles.Area}>
            <Editable.Input className={styles.Input} aria-label="Title" placeholder="Enter text..." />
            <Editable.Preview className={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
          </div>
        </div>
      </Editable.Root>
      <button
        type="button"
        className={button.Root}
        disabled={editingValue !== null}
        onClick={() => setEditingValue('')}
      >
        Start editing
      </button>
    </div>
  )
}
