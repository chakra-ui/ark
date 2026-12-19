import { ScrollArea, useStickToBottom } from '@ark-ui/react/scroll-area'
import { useEffect, useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/scroll-area.module.css'

export const StickToBottom = () => {
  const [messages, setMessages] = useState(() => Array.from({ length: 12 }, (_, index) => index + 1))
  const [streaming, setStreaming] = useState(true)
  const stickToBottom = useStickToBottom()

  useEffect(() => {
    if (!streaming) return
    const timer = setInterval(() => setMessages((prev) => [...prev, prev.length + 1]), 800)
    return () => clearInterval(timer)
  }, [streaming])

  return (
    <div className="stack">
      <button type="button" className={button.Root} onClick={() => setStreaming((value) => !value)}>
        {streaming ? 'Pause' : 'Stream'}
      </button>
      <ScrollArea.Root className={`${styles.Root} ${styles.Chat}`}>
        <ScrollArea.Viewport className={styles.Viewport} ref={stickToBottom.viewportRef}>
          <ScrollArea.Content className={styles.Content} ref={stickToBottom.contentRef}>
            {messages.map((message) => (
              <p key={message} className={styles.Message}>
                Message {message}
              </p>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar className={styles.Scrollbar}>
          <ScrollArea.Thumb className={styles.Thumb} />
        </ScrollArea.Scrollbar>
        {stickToBottom.unseen && (
          <button
            type="button"
            className={styles.JumpToLatest}
            onClick={() => stickToBottom.scrollToBottom({ behavior: 'smooth' })}
          >
            Jump to latest
          </button>
        )}
      </ScrollArea.Root>
    </div>
  )
}
