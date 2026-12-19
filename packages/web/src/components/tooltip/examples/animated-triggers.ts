import { createElement, Bold, Italic, Strikethrough, Underline } from 'lucide'

import '@ark-ui/web/tooltip'

import styles from 'styles/tooltip.module.css'

const icon = (node: Parameters<typeof createElement>[0]) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const tools = [
  { value: 'bold', label: 'Bold', icon: icon(Bold) },
  { value: 'italic', label: 'Italic text', icon: icon(Italic) },
  { value: 'underline', label: 'Underline the selected text', icon: icon(Underline) },
  { value: 'strikethrough', label: 'Strikethrough', icon: icon(Strikethrough) },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tooltip>
      <div class="${styles.Toolbar}">
        ${tools
          .map(
            (tool) => /* html */ `
          <ark-tooltip-trigger value="${tool.value}">
            <button class="${styles.ToolbarButton}" aria-label="${tool.label}">${tool.icon}</button>
          </ark-tooltip-trigger>`,
          )
          .join('')}
      </div>
      <ark-tooltip-positioner class="${styles.AnimatedPositioner}">
        <ark-tooltip-viewport class="${styles.Viewport}">
          ${tools
            .map(
              (tool) =>
                /* html */ `<ark-tooltip-content value="${tool.value}" class="${styles.ViewportContent}">${tool.label}</ark-tooltip-content>`,
            )
            .join('')}
        </ark-tooltip-viewport>
      </ark-tooltip-positioner>
    </ark-tooltip>`
}
