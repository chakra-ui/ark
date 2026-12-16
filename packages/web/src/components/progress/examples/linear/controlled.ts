import type { ProgressElement } from '@ark-ui/web/progress'

import button from 'styles/button.module.css'

import '@ark-ui/web/progress'

import styles from 'styles/progress.module.css'

const element = (html: string) => {
  const host = document.createElement('div')
  host.innerHTML = html
  return host.firstElementChild as HTMLElement
}

export function mount(root: HTMLElement) {
  const progressEl = element(/* html */ `
  <ark-progress class="${styles.Root}" value="42">
    <ark-progress-label class="${styles.Label}">Label</ark-progress-label>
    <ark-progress-value-text class="${styles.ValueText}"></ark-progress-value-text>
    <ark-progress-track class="${styles.Track}">
      <ark-progress-range class="${styles.Range}"></ark-progress-range>
    </ark-progress-track>
  </ark-progress>`) as ProgressElement
  const setButton = element(/* html */ `<button class="${button.Root}">Set to 50</button>`)
  setButton.addEventListener('click', () => progressEl.setAttribute('value', '50'))
  const stack = element(/* html */ `<div class="stack"></div>`)
  stack.append(setButton, progressEl)
  root.replaceChildren(stack)
}
