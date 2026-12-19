import { useAnimationFrame } from '@ark-ui/solid/timers'
import { For, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/timers.module.css'

export const AnimationFrame = () => {
  const [items, setItems] = createSignal(Array.from({ length: 5 }, (_, index) => index + 1))
  let listRef: HTMLUListElement | undefined
  const frame = useAnimationFrame()

  const addItem = () => {
    setItems((prev) => [...prev, prev.length + 1])
    frame.request(() => {
      if (listRef) listRef.scrollTop = listRef.scrollHeight
    })
  }

  return (
    <div class="stack">
      <ul ref={listRef} class={styles.List}>
        <For each={items()}>{(item) => <li class={styles.Item}>Item {item}</li>}</For>
      </ul>
      <button type="button" class={button.Root} onClick={addItem}>
        Add item
      </button>
    </div>
  )
}
