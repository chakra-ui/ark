import { Presence } from '@ark-ui/react/presence'
import { XIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/presence.module.css'

interface Notification {
  id: number
  text: string
  present: boolean
}

let nextId = 1

export const Animate = () => {
  const [items, setItems] = useState<Notification[]>([])

  const add = () => {
    const id = nextId++
    setItems((prev) => [...prev, { id, text: `Notification ${id}`, present: true }])
  }

  const dismiss = (id: number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, present: false } : item)))
  }

  const remove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="stack">
      <button className={button.Root} type="button" onClick={add}>
        Add notification
      </button>
      <div className={styles.List}>
        {items.map((item) => (
          <Presence
            key={item.id}
            present={item.present}
            unmountOnExit
            onExitComplete={() => remove(item.id)}
            className={styles.Notification}
          >
            {item.text}
            <button type="button" className={styles.Dismiss} aria-label="Dismiss" onClick={() => dismiss(item.id)}>
              <XIcon />
            </button>
          </Presence>
        ))}
      </div>
    </div>
  )
}
