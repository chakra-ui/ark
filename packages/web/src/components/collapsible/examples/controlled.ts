import { createElement, ChevronRight } from 'lucide'

import '@ark-ui/web/collapsible'

import button from 'styles/button.module.css'
import styles from 'styles/collapsible.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="stack">
      <button type="button" class="${button.Root}">Show details</button>
      <ark-collapsible class="${styles.Root}">
        <ark-collapsible-trigger>
          <button class="${styles.Trigger}">
            What is Ark UI?
            <ark-collapsible-indicator class="${styles.Indicator}">${createElement(ChevronRight, { 'aria-hidden': 'true' }).outerHTML}</ark-collapsible-indicator>
          </button>
        </ark-collapsible-trigger>
        <ark-collapsible-content class="${styles.Content}"><div class="${styles.Body}">Ark UI is a headless component library for building accessible, high-quality UI components for React, Solid, Vue, and Svelte.</div></ark-collapsible-content>
      </ark-collapsible>
    </div>`
  const collapsible = root.querySelector('ark-collapsible')!
  const toggle = root.querySelector<HTMLButtonElement>(`.${button.Root}`)!
  const setOpen = (open: boolean) => {
    collapsible.open = open
    toggle.textContent = open ? 'Hide details' : 'Show details'
  }
  toggle.addEventListener('click', () => setOpen(!collapsible.open))
  collapsible.addEventListener('openchange', (event) => setOpen(event.detail.open))
}
