import { Carousel, useCarousel } from '@ark-ui/solid/carousel'
import { For, Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/carousel.module.css'

const steps = [
  {
    title: 'Connect your bank',
    text: 'Link an account so spending shows up on its own. We never store your password.',
  },
  { title: 'Set a monthly budget', text: 'Pick a limit for groceries, rent and the rest. You can change it any time.' },
  { title: 'Get an alert before you overspend', text: 'We nudge you at 80% of a budget, not after the fact.' },
  { title: 'Invite your partner', text: 'Share budgets with one person and see each other’s spending.' },
]

export const Progress = () => {
  const carousel = useCarousel({ count: steps.length, translations: { previousTrigger: 'Back', nextTrigger: 'Next' } })
  const [done, setDone] = createSignal(false)
  const progress = () => ((carousel().page + 1) / steps.length) * 100

  return (
    <Show
      when={!done()}
      fallback={
        <div class={styles.Root}>
          <div class={styles.Step}>
            <h3>You’re all set</h3>
            <p>Your budget is ready. You can change any of these steps in Settings.</p>
          </div>
          <button
            class={button.Root}
            onClick={() => {
              setDone(false)
              carousel().scrollToIndex(0, true)
            }}
          >
            Replay tour
          </button>
        </div>
      }
    >
      <Carousel.RootProvider class={styles.Root} value={carousel}>
        <div class={styles.ProgressTrack}>
          <div class={styles.ProgressFill} style={{ width: `${progress()}%` }} />
        </div>
        <Carousel.Viewport class={styles.Viewport}>
          <For each={steps}>
            {(step, index) => (
              <Carousel.Item class={styles.Item} index={index()}>
                <div class={styles.Step}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Carousel.Item>
            )}
          </For>
        </Carousel.Viewport>
        <div class={styles.Footer}>
          <Carousel.PrevTrigger class={button.Root}>Back</Carousel.PrevTrigger>
          <Carousel.ProgressText class={styles.ProgressText}>
            Step {carousel().page + 1} of {steps.length}
          </Carousel.ProgressText>
          <Show
            when={carousel().canScrollNext}
            fallback={
              <button class={button.Root} data-variant="solid" onClick={() => setDone(true)}>
                Get started
              </button>
            }
          >
            <Carousel.NextTrigger class={button.Root} data-variant="solid">
              Next
            </Carousel.NextTrigger>
          </Show>
        </div>
      </Carousel.RootProvider>
    </Show>
  )
}
