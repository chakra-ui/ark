import { Carousel, useCarousel } from '@ark-ui/react/carousel'
import { useState } from 'react'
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
  const [done, setDone] = useState(false)
  const progress = ((carousel.page + 1) / steps.length) * 100

  if (done) {
    return (
      <div className={styles.Root}>
        <div className={styles.Step}>
          <h3>You’re all set</h3>
          <p>Your budget is ready. You can change any of these steps in Settings.</p>
        </div>
        <button
          className={button.Root}
          onClick={() => {
            setDone(false)
            carousel.scrollToIndex(0, true)
          }}
        >
          Replay tour
        </button>
      </div>
    )
  }

  return (
    <Carousel.RootProvider className={styles.Root} value={carousel}>
      <div className={styles.ProgressTrack}>
        <div className={styles.ProgressFill} style={{ width: `${progress}%` }} />
      </div>
      <Carousel.Viewport className={styles.Viewport}>
        {steps.map((step, index) => (
          <Carousel.Item className={styles.Item} key={step.title} index={index}>
            <div className={styles.Step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel.Viewport>
      <div className={styles.Footer}>
        <Carousel.PrevTrigger className={button.Root}>Back</Carousel.PrevTrigger>
        <Carousel.ProgressText className={styles.ProgressText}>
          Step {carousel.page + 1} of {steps.length}
        </Carousel.ProgressText>
        {carousel.canScrollNext ? (
          <Carousel.NextTrigger className={button.Root} data-variant="solid">
            Next
          </Carousel.NextTrigger>
        ) : (
          <button className={button.Root} data-variant="solid" onClick={() => setDone(true)}>
            Get started
          </button>
        )}
      </div>
    </Carousel.RootProvider>
  )
}
