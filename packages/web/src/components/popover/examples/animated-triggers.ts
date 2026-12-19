import '@ark-ui/web/popover'

import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { value: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { value: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { value: 'archive', label: 'Archive', detail: 'Move this item to the archive. You can restore it at any time.' },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-popover>
      <div class="${button.Group}">
        ${items
          .map(
            (item) =>
              /* html */ `<ark-popover-trigger value="${item.value}"><button class="${button.Root}">${item.label}</button></ark-popover-trigger>`,
          )
          .join('')}
      </div>
      <ark-popover-positioner class="${styles.AnimatedPositioner}">
        <ark-popover-viewport class="${styles.Viewport}">
          ${items
            .map(
              (item) => /* html */ `
            <ark-popover-content value="${item.value}" class="${styles.ViewportContent}">
              <ark-popover-title class="${styles.Title}">${item.label}</ark-popover-title>
              <ark-popover-description class="${styles.Description}">${item.detail}</ark-popover-description>
            </ark-popover-content>`,
            )
            .join('')}
        </ark-popover-viewport>
      </ark-popover-positioner>
    </ark-popover>`
}
