import { Editable, type EditableInteractOutsideDetails } from '@ark-ui/react/editable'
import { CheckIcon, PencilIcon, XIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import styles from 'styles/editable.module.css'

export const Controls = () => {
  const [value, setValue] = useState('Click edit to start')
  const controlRef = useRef<HTMLDivElement>(null)

  const keepEditing = (details: EditableInteractOutsideDetails) => {
    if (details.target instanceof Node && controlRef.current?.contains(details.target)) {
      details.preventDefault()
    }
  }

  return (
    <Editable.Root
      getValueText={() => value}
      onCommit={(details) => setValue(details.text)}
      onInteractOutside={keepEditing}
    >
      <div className={styles.Root}>
        <span className={styles.Label}>Title</span>
        <div className={styles.Area}>
          <Editable.Input className={styles.Input} aria-label="Title" />
          <Editable.Preview className={styles.Preview}>{value}</Editable.Preview>
        </div>
        <Editable.Context>
          {(editable) => (
            <div className={styles.Control} ref={controlRef}>
              {editable.editing ? (
                <>
                  <button
                    type="button"
                    className={styles.SubmitTrigger}
                    aria-label="Save"
                    onClick={() => editable.commit()}
                  >
                    <CheckIcon />
                  </button>
                  <button
                    type="button"
                    className={styles.CancelTrigger}
                    aria-label="Cancel"
                    onClick={() => editable.cancel()}
                  >
                    <XIcon />
                  </button>
                </>
              ) : (
                <button type="button" className={styles.EditTrigger} aria-label="Edit" onClick={() => editable.edit()}>
                  <PencilIcon />
                </button>
              )}
            </div>
          )}
        </Editable.Context>
      </div>
    </Editable.Root>
  )
}
