import { createElement, ChevronRight } from 'lucide'

import '@ark-ui/web/collapsible'

import styles from 'styles/collapsible.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-collapsible class="${styles.Root}" hidden-until-found>
      <ark-collapsible-trigger>
        <button class="${styles.Trigger}">
          Release notes
          <ark-collapsible-indicator class="${styles.Indicator}">${createElement(ChevronRight, { 'aria-hidden': 'true' }).outerHTML}</ark-collapsible-indicator>
        </button>
      </ark-collapsible-trigger>
      <ark-collapsible-content class="${styles.Content}">
        <div class="${styles.Body}">
          This release adds keyboard shortcuts, faster search and a new dark theme. Press Ctrl+F or Cmd+F and search
          for "keyboard" to reveal this text.
        </div>
      </ark-collapsible-content>
    </ark-collapsible>`
}
