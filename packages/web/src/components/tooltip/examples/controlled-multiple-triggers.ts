import { createElement, Bold, Italic, Underline } from 'lucide'

import '@ark-ui/web/tooltip'

import button from 'styles/button.module.css'
import styles from 'styles/tooltip.module.css'

const icon = (node: Parameters<typeof createElement>[0]) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const tools = [
  { id: 'bold', label: 'Bold', icon: icon(Bold) },
  { id: 'italic', label: 'Italic', icon: icon(Italic) },
  { id: 'underline', label: 'Underline', icon: icon(Underline) },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tooltip open="false" trigger-value="">
      <div class="${button.Group}">
        <div class="${styles.Toolbar}">
          ${tools
            .map(
              (tool) => /* html */ `
            <ark-tooltip-trigger value="${tool.id}">
              <button class="${styles.ToolbarButton}" aria-label="${tool.label}">${tool.icon}</button>
            </ark-tooltip-trigger>`,
            )
            .join('')}
        </div>
        <button type="button" class="${button.Root}" data-show>Show Underline hint</button>
      </div>
      <ark-tooltip-positioner class="${styles.Positioner}">
        <ark-tooltip-content class="${styles.Content}"></ark-tooltip-content>
      </ark-tooltip-positioner>
    </ark-tooltip>`

  const tooltipEl = root.querySelector('ark-tooltip')!
  const content = root.querySelector('ark-tooltip-content')!

  const setTriggerValue = (value: string | null) => {
    tooltipEl.setAttribute('trigger-value', value ?? '')
    content.textContent = tools.find((tool) => tool.id === value)?.label ?? ''
  }

  tooltipEl.addEventListener('openchange', (event) => tooltipEl.setAttribute('open', String(event.detail.open)))
  tooltipEl.addEventListener('triggervaluechange', (event) => setTriggerValue(event.detail.value))
  root.querySelector('[data-show]')!.addEventListener('click', () => {
    setTriggerValue('underline')
    tooltipEl.setAttribute('open', 'true')
  })
}
