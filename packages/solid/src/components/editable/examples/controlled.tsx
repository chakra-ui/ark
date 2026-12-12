import { Editable } from '@ark-ui/solid/editable'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

export const Controlled = () => {
  const [value, setValue] = createSignal('Hello World')
  const [editingValue, setEditingValue] = createSignal<string | null>(null)

  return (
    <div class="stack">
      <Editable.Root
        getValueText={() => value()}
        onCommit={(details) => setValue(details.text)}
        editingValue={editingValue()}
        onEditingValueChange={(details) => setEditingValue(details.editingValue)}
      >
        <div class={styles.Root}>
          <span class={styles.Label}>Title</span>
          <div class={styles.Area}>
            <Editable.Input class={styles.Input} aria-label="Title" placeholder="Enter text..." />
            <Editable.Preview class={styles.Preview}>{value() || 'Enter text...'}</Editable.Preview>
          </div>
        </div>
      </Editable.Root>
      <button type="button" class={button.Root} disabled={editingValue() !== null} onClick={() => setEditingValue('')}>
        Start editing
      </button>
    </div>
  )
}
