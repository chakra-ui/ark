import '@ark-ui/web/carousel'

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

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-carousel class="${styles.Root}">
    <div class="${styles.ProgressTrack}"><div class="${styles.ProgressFill}"></div></div>
    <ark-carousel-viewport class="${styles.Viewport}">
      ${steps
        .map(
          (step) => /* html */ `
      <ark-carousel-item class="${styles.Item}">
        <div class="${styles.Step}"><h3>${step.title}</h3><p>${step.text}</p></div>
      </ark-carousel-item>`,
        )
        .join('')}
    </ark-carousel-viewport>
    <div class="${styles.Footer}">
      <ark-carousel-prev-trigger><button class="${button.Root}">Back</button></ark-carousel-prev-trigger>
      <ark-carousel-progress-text class="${styles.ProgressText}">Step 1 of ${steps.length}</ark-carousel-progress-text>
      <ark-carousel-next-trigger><button class="${button.Root}" data-variant="solid">Next</button></ark-carousel-next-trigger>
      <button class="${button.Root}" data-variant="solid" data-finish hidden>Get started</button>
    </div>
  </ark-carousel>
  <div class="${styles.Root}" data-done hidden>
    <div class="${styles.Step}">
      <h3>You’re all set</h3>
      <p>Your budget is ready. You can change any of these steps in Settings.</p>
    </div>
    <button class="${button.Root}" data-replay>Replay tour</button>
  </div>`

  const carouselEl = root.querySelector('ark-carousel')!
  carouselEl.translations = { previousTrigger: 'Back', nextTrigger: 'Next' }
  const fill = root.querySelector<HTMLElement>(`.${styles.ProgressFill}`)!
  const text = root.querySelector('ark-carousel-progress-text')!
  const next = root.querySelector('ark-carousel-next-trigger')!
  const finish = root.querySelector<HTMLButtonElement>('[data-finish]')!
  const done = root.querySelector<HTMLElement>('[data-done]')!

  const update = (page: number) => {
    const last = page === steps.length - 1
    fill.style.width = `${((page + 1) / steps.length) * 100}%`
    text.textContent = `Step ${page + 1} of ${steps.length}`
    next.hidden = last
    finish.hidden = !last
  }

  update(0)
  carouselEl.addEventListener('pagechange', (event) => update(event.detail.page))

  finish.addEventListener('click', () => {
    carouselEl.hidden = true
    done.hidden = false
  })

  root.querySelector('[data-replay]')!.addEventListener('click', () => {
    done.hidden = true
    carouselEl.hidden = false
    carouselEl.api?.scrollToIndex(0, true)
  })
}
