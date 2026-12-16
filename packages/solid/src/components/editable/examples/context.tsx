import { Editable } from '@ark-ui/solid/editable'
import { createSignal } from 'solid-js'
import styles from 'styles/editable.module.css'

export const Context = () => {
  const [value, setValue] = createSignal('Hello World')

  return (
    <Editable.Root getValueText={() => value()} onCommit={(details) => setValue(details.text)}>
      <div class={styles.Root}>
        <span class={styles.Label}>Title</span>
        <div class={styles.Area}>
          <Editable.Input class={styles.Input} aria-label="Title" placeholder="Enter text..." />
          <Editable.Preview class={styles.Preview}>{value() || 'Enter text...'}</Editable.Preview>
        </div>
        <Editable.Context>
          {(editable) => (
            <span class={styles.HelperText}>
              {editable().editing ? 'Enter to save, Esc to cancel' : 'Click the text to edit'}
            </span>
          )}
        </Editable.Context>
      </div>
    </Editable.Root>
  )
}
