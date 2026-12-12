import { Editable, type EditableInteractOutsideDetails } from '@ark-ui/solid/editable'
import { CheckIcon, PencilIcon, XIcon } from 'lucide-solid'
import { Show, createSignal } from 'solid-js'
import styles from 'styles/editable.module.css'

export const Controls = () => {
  const [value, setValue] = createSignal('Click edit to start')
  let controlRef: HTMLDivElement | undefined

  const keepEditing = (details: EditableInteractOutsideDetails) => {
    if (details.target instanceof Node && controlRef?.contains(details.target)) {
      details.preventDefault()
    }
  }

  return (
    <Editable.Root
      getValueText={() => value()}
      onCommit={(details) => setValue(details.text)}
      onInteractOutside={keepEditing}
    >
      <div class={styles.Root}>
        <span class={styles.Label}>Title</span>
        <div class={styles.Area}>
          <Editable.Input class={styles.Input} aria-label="Title" />
          <Editable.Preview class={styles.Preview}>{value()}</Editable.Preview>
        </div>
        <Editable.Context>
          {(editable) => (
            <div class={styles.Control} ref={controlRef}>
              <Show
                when={editable().editing}
                fallback={
                  <button type="button" class={styles.EditTrigger} aria-label="Edit" onClick={() => editable().edit()}>
                    <PencilIcon />
                  </button>
                }
              >
                <button
                  type="button"
                  class={styles.SubmitTrigger}
                  aria-label="Save"
                  onClick={() => editable().commit()}
                >
                  <CheckIcon />
                </button>
                <button
                  type="button"
                  class={styles.CancelTrigger}
                  aria-label="Cancel"
                  onClick={() => editable().cancel()}
                >
                  <XIcon />
                </button>
              </Show>
            </div>
          )}
        </Editable.Context>
      </div>
    </Editable.Root>
  )
}
