import { Editable } from '@ark-ui/solid/editable'
import { createSignal } from 'solid-js'
import styles from 'styles/editable.module.css'

export const Textarea = () => {
  const [value, setValue] = createSignal(
    'Ark UI is a headless component library for building reusable, scalable design systems.',
  )

  return (
    <Editable.Root
      activationMode="dblclick"
      getValueText={() => value()}
      onCommit={(details) => setValue(details.text)}
    >
      <div class={styles.Root}>
        <span class={styles.Label}>Description</span>
        <div class={styles.Area}>
          <Editable.Input
            class={styles.Textarea}
            aria-label="Description"
            placeholder="Enter a description..."
            render={(props) => <textarea {...props()} />}
          />
          <Editable.Preview class={styles.Textarea}>{value() || 'Enter a description...'}</Editable.Preview>
        </div>
        <div class={styles.HelperText}>Press Cmd + Enter to save</div>
      </div>
    </Editable.Root>
  )
}
