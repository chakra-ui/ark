import '@ark-ui/web/tooltip'

import styles from 'styles/tooltip.module.css'

const files = [
  'invoice-0042.pdf',
  'Q3 board meeting – financial summary and forecast.xlsx',
  'logo.svg',
  'customer-interviews-transcripts-march-2026-final-v2.docx',
]

export function mount(root: HTMLElement) {
  const host = document.createElement('ul')
  host.className = styles.Files
  host.innerHTML = files
    .map(
      (name) => /* html */ `
      <li>
        <ark-tooltip open="false" placement="right">
          <ark-tooltip-trigger><button class="${styles.FileName}">${name}</button></ark-tooltip-trigger>
          <ark-tooltip-positioner class="${styles.Positioner}">
            <ark-tooltip-content class="${styles.Content}">${name}</ark-tooltip-content>
          </ark-tooltip-positioner>
        </ark-tooltip>
      </li>`,
    )
    .join('')

  for (const tooltip of host.querySelectorAll('ark-tooltip')) {
    const button = tooltip.querySelector('button')!
    tooltip.addEventListener('openchange', (event) => {
      const truncated = button.scrollWidth > button.clientWidth
      tooltip.setAttribute('open', String(event.detail.open && truncated))
    })
  }
  root.replaceChildren(host)
}
