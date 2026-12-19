import { trackStickToBottom } from '@zag-js/dom-query/scroll'

import '@ark-ui/web/scroll-area'

import button from 'styles/button.module.css'
import styles from 'styles/scroll-area.module.css'

const message = (index: number) => {
  const node = document.createElement('p')
  node.className = styles.Message
  node.textContent = `Message ${index}`
  return node
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <button type="button" class="${button.Root}" data-toggle>Pause</button>
    <ark-scroll-area class="${styles.Root} ${styles.Chat}">
      <ark-scroll-area-viewport class="${styles.Viewport}">
        <ark-scroll-area-content class="${styles.Content}"></ark-scroll-area-content>
      </ark-scroll-area-viewport>
      <ark-scroll-area-scrollbar class="${styles.Scrollbar}">
        <ark-scroll-area-thumb class="${styles.Thumb}"></ark-scroll-area-thumb>
      </ark-scroll-area-scrollbar>
      <button type="button" class="${styles.JumpToLatest}" hidden>Jump to latest</button>
    </ark-scroll-area>
  </div>`

  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]')!
  const viewport = root.querySelector<HTMLElement>('ark-scroll-area-viewport')!
  const content = root.querySelector<HTMLElement>('ark-scroll-area-content')!
  const jump = root.querySelector<HTMLButtonElement>(`.${styles.JumpToLatest}`)!

  let count = 0
  const append = () => content.append(message(++count))
  for (let index = 0; index < 12; index++) append()

  const stickToBottom = trackStickToBottom(viewport, {
    content,
    onChange: ({ unseen }) => {
      jump.hidden = !unseen
    },
  })

  let timer: ReturnType<typeof setInterval> | undefined
  const tick = () => {
    if (root.isConnected) return append()
    clearInterval(timer)
    stickToBottom.cleanup()
  }
  const setStreaming = (streaming: boolean) => {
    clearInterval(timer)
    timer = streaming ? setInterval(tick, 800) : undefined
    toggle.textContent = streaming ? 'Pause' : 'Stream'
  }

  toggle.addEventListener('click', () => setStreaming(timer === undefined))
  jump.addEventListener('click', () => stickToBottom.scrollToBottom({ behavior: 'smooth' }))
  setStreaming(true)
}
