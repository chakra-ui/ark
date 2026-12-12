import { Editable } from '@ark-ui/solid/editable'
import { createSignal } from 'solid-js'
import styles from 'styles/editable.module.css'

export const DoubleClick = () => {
  const [value, setValue] = createSignal('Double-click to edit')

  return (
    <Editable.Root
      activationMode="dblclick"
      getValueText={() => value()}
      onCommit={(details) => setValue(details.text)}
    >
      <div class={styles.Root}>
        <span class={styles.Label}>Title</span>
        <div class={styles.Area}>
          <Editable.Input class={styles.Input} aria-label="Title" />
          <Editable.Preview class={styles.Preview}>{value()}</Editable.Preview>
        </div>
      </div>
    </Editable.Root>
  )
}
