import { Editable, useEditable } from '@ark-ui/solid/editable'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

export const RootProvider = () => {
  const [value, setValue] = createSignal('Hello World')
  const editable = useEditable({ getValueText: () => value(), onCommit: (details) => setValue(details.text) })

  return (
    <div class="stack">
      <Editable.RootProvider value={editable}>
        <div class={styles.Root}>
          <span class={styles.Label}>Title</span>
          <div class={styles.Area}>
            <Editable.Input class={styles.Input} aria-label="Title" placeholder="Enter text..." />
            <Editable.Preview class={styles.Preview}>{value() || 'Enter text...'}</Editable.Preview>
          </div>
        </div>
      </Editable.RootProvider>
      <button type="button" class={button.Root} disabled={editable().editing} onClick={() => editable().edit()}>
        Edit
      </button>
    </div>
  )
}
