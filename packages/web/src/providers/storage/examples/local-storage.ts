import { createLocalStorage } from '@ark-ui/web/storage'

import button from 'styles/button.module.css'
import styles from 'styles/storage.module.css'

const announcement = createLocalStorage({ key: 'ark-demo:shortcuts-banner-dismissed', defaultValue: false })

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Banner}">
      <p><strong>New:</strong> press ⌘K to search from anywhere.</p>
      <button class="${button.Root}" data-action="dismiss">Dismiss</button>
    </div>
    <button class="${button.Root}" data-action="show">Show the announcement again</button>`

  const banner = root.querySelector<HTMLElement>(`.${styles.Banner}`)!
  const show = root.querySelector<HTMLButtonElement>('[data-action="show"]')!

  const render = (dismissed: boolean) => {
    banner.hidden = dismissed
    show.hidden = !dismissed
  }

  root.querySelector('[data-action="dismiss"]')!.addEventListener('click', () => announcement.set(true))
  show.addEventListener('click', () => announcement.remove())

  render(announcement.get())
  const unsubscribe = announcement.subscribe((dismissed) => {
    if (!root.isConnected) return unsubscribe()
    render(dismissed)
  })
}
