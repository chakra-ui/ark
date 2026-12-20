import '@ark-ui/web/scroll-area'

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

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <ark-scroll-area class="${styles.Root} ${styles.FadeRoot}">
      <ark-scroll-area-viewport class="${styles.Viewport}">
        <ark-scroll-area-content class="${styles.Content}">
          ${sections
            .map(
              (section) => `<section>
            <h3 class="${styles.Heading}">${section.title}</h3>
            <p class="${styles.Paragraph}">${section.body}</p>
          </section>`,
            )
            .join('')}
        </ark-scroll-area-content>
      </ark-scroll-area-viewport>
      <ark-scroll-area-scrollbar class="${styles.Scrollbar}">
        <ark-scroll-area-thumb class="${styles.Thumb}"></ark-scroll-area-thumb>
      </ark-scroll-area-scrollbar>
    </ark-scroll-area>
    <button type="button" class="${button.Root}" disabled>Scroll to the end to accept</button>
  </div>`

  const viewport = root.querySelector<HTMLElement>('ark-scroll-area-viewport')!
  const accept = root.querySelector<HTMLButtonElement>(`.${button.Root}`)!

  const observer = new MutationObserver(() => {
    if (!viewport.hasAttribute('data-at-bottom')) return
    accept.disabled = false
    accept.textContent = 'Accept terms'
    observer.disconnect()
  })
  observer.observe(viewport, { attributes: true, attributeFilter: ['data-at-bottom'] })
}
