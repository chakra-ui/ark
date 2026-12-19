import { Presence } from '@ark-ui/solid/presence'
import { XIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/presence.module.css'

let nextId = 1

export const Animate = () => {
  const [items, setItems] = createSignal<number[]>([])
  const [dismissed, setDismissed] = createSignal<number[]>([])

  const add = () => setItems((prev) => [...prev, nextId++])
  const dismiss = (id: number) => setDismissed((prev) => [...prev, id])
  const remove = (id: number) => {
    setItems((prev) => prev.filter((item) => item !== id))
    setDismissed((prev) => prev.filter((item) => item !== id))
  }

  return (
    <div class="stack">
      <button class={button.Root} type="button" onClick={add}>
        Add notification
      </button>
      <div class={styles.List}>
        <For each={items()}>
          {(id) => (
            <Presence
              present={!dismissed().includes(id)}
              unmountOnExit
              onExitComplete={() => remove(id)}
              class={styles.Notification}
            >
              Notification {id}
              <button type="button" class={styles.Dismiss} aria-label="Dismiss" onClick={() => dismiss(id)}>
                <XIcon />
              </button>
            </Presence>
          )}
        </For>
      </div>
    </div>
  )
}
