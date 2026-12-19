import { ScrollArea, useStickToBottom } from '@ark-ui/solid/scroll-area'
import { For, Show, createEffect, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/scroll-area.module.css'

export const StickToBottom = () => {
  const [messages, setMessages] = createSignal(Array.from({ length: 12 }, (_, index) => index + 1))
  const [streaming, setStreaming] = createSignal(true)
  const stickToBottom = useStickToBottom()

  createEffect(streaming, (active) => {
    if (!active) return
    const timer = setInterval(() => setMessages((prev) => [...prev, prev.length + 1]), 800)
    return () => clearInterval(timer)
  })

  return (
    <div class="stack">
      <button type="button" class={button.Root} onClick={() => setStreaming((value) => !value)}>
        {streaming() ? 'Pause' : 'Stream'}
      </button>
      <ScrollArea.Root class={`${styles.Root} ${styles.Chat}`}>
        <ScrollArea.Viewport class={styles.Viewport} ref={stickToBottom().viewportRef}>
          <ScrollArea.Content class={styles.Content} ref={stickToBottom().contentRef}>
            <For each={messages()}>{(message) => <p class={styles.Message}>Message {message}</p>}</For>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar class={styles.Scrollbar}>
          <ScrollArea.Thumb class={styles.Thumb} />
        </ScrollArea.Scrollbar>
        <Show when={stickToBottom().unseen}>
          <button
            type="button"
            class={styles.JumpToLatest}
            onClick={() => stickToBottom().scrollToBottom({ behavior: 'smooth' })}
          >
            Jump to latest
          </button>
        </Show>
      </ScrollArea.Root>
    </div>
  )
}
