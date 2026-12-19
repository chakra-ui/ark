import '@ark-ui/web/popover'

import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { id: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { id: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { id: 'archive', label: 'Archive', detail: 'Move this item to the archive.' },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-popover open="false" trigger-value="">
      <div class="${button.Group}">
        ${items
          .map(
            (item) =>
              /* html */ `<ark-popover-trigger value="${item.id}"><button class="${button.Root}">${item.label}</button></ark-popover-trigger>`,
          )
          .join('')}
        <button type="button" class="${button.Root}" data-open>Open Archive from code</button>
      </div>
      <ark-popover-positioner class="${styles.Positioner}">
        <ark-popover-content class="${styles.Content}">
          <ark-popover-title class="${styles.Title}"></ark-popover-title>
          <ark-popover-description class="${styles.Description}"></ark-popover-description>
        </ark-popover-content>
      </ark-popover-positioner>
    </ark-popover>`

  const popoverEl = root.querySelector('ark-popover')!

  const setTriggerValue = (value: string | null) => {
    const item = items.find((item) => item.id === value)
    popoverEl.setAttribute('trigger-value', value ?? '')
    root.querySelector('ark-popover-title')!.textContent = item?.label ?? ''
    root.querySelector('ark-popover-description')!.textContent = item?.detail ?? ''
  }

  popoverEl.addEventListener('openchange', (event) => popoverEl.setAttribute('open', String(event.detail.open)))
  popoverEl.addEventListener('triggervaluechange', (event) => setTriggerValue(event.detail.value))
  root.querySelector('[data-open]')!.addEventListener('click', () => {
    setTriggerValue('archive')
    popoverEl.setAttribute('open', 'true')
  })
}
