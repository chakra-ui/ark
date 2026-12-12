import { Editable, useEditable } from '@ark-ui/react/editable'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

export const RootProvider = () => {
  const [value, setValue] = useState('Hello World')
  const editable = useEditable({ getValueText: () => value, onCommit: (details) => setValue(details.text) })

  return (
    <div className="stack">
      <Editable.RootProvider value={editable}>
        <div className={styles.Root}>
          <span className={styles.Label}>Title</span>
          <div className={styles.Area}>
            <Editable.Input className={styles.Input} aria-label="Title" placeholder="Enter text..." />
            <Editable.Preview className={styles.Preview}>{value || 'Enter text...'}</Editable.Preview>
          </div>
        </div>
      </Editable.RootProvider>
      <button type="button" className={button.Root} disabled={editable.editing} onClick={() => editable.edit()}>
        Edit
      </button>
    </div>
  )
}
