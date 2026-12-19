import { useAnimationFrame } from '@ark-ui/react/timers'
import { useRef, useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/timers.module.css'

export const AnimationFrame = () => {
  const [items, setItems] = useState(() => Array.from({ length: 5 }, (_, index) => index + 1))
  const listRef = useRef<HTMLUListElement>(null)
  const frame = useAnimationFrame()

  const addItem = () => {
    setItems((prev) => [...prev, prev.length + 1])
    frame.request(() => {
      const list = listRef.current
      if (list) list.scrollTop = list.scrollHeight
    })
  }

  return (
    <div className="stack">
      <ul ref={listRef} className={styles.List}>
        {items.map((item) => (
          <li key={item} className={styles.Item}>
            Item {item}
          </li>
        ))}
      </ul>
      <button type="button" className={button.Root} onClick={addItem}>
        Add item
      </button>
    </div>
  )
}
