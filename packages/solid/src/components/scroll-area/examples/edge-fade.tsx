import { ScrollArea, useScrollArea } from '@ark-ui/solid/scroll-area'
import { createEffect, createSignal, For } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/scroll-area.module.css'

const sections = [
  {
    title: '1. Your account',
    body: 'You are responsible for activity on your account. Keep your password private and tell us right away if you think someone else has access.',
  },
  {
    title: '2. Acceptable use',
    body: 'Do not use the service to send spam, break the law, or interfere with other customers. We may suspend accounts that put the platform at risk.',
  },
  {
    title: '3. Billing',
    body: 'Paid plans renew each billing cycle until you cancel. Downgrades take effect at the end of the current cycle, and we do not refund partial months.',
  },
  {
    title: '4. Your data',
    body: 'You own the content you upload. You can export it at any time, and we delete it within 30 days of closing your account.',
  },
  {
    title: '5. Changes',
    body: 'We will email you at least 14 days before these terms change. Continuing to use the service after that date means you accept the new terms.',
  },
]

export const EdgeFade = () => {
  const scrollArea = useScrollArea()
  const [read, setRead] = createSignal(false)

  createEffect(
    () => scrollArea().isAtBottom,
    (atBottom) => {
      if (atBottom) setRead(true)
    },
  )

  return (
    <div class="stack">
      <ScrollArea.RootProvider class={`${styles.Root} ${styles.FadeRoot}`} value={scrollArea}>
        <ScrollArea.Viewport class={styles.Viewport}>
          <ScrollArea.Content class={styles.Content}>
            <For each={sections}>
              {(section) => (
                <section>
                  <h3 class={styles.Heading}>{section.title}</h3>
                  <p class={styles.Paragraph}>{section.body}</p>
                </section>
              )}
            </For>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar class={styles.Scrollbar}>
          <ScrollArea.Thumb class={styles.Thumb} />
        </ScrollArea.Scrollbar>
      </ScrollArea.RootProvider>
      <button type="button" class={button.Root} disabled={!read()}>
        {read() ? 'Accept terms' : 'Scroll to the end to accept'}
      </button>
    </div>
  )
}
