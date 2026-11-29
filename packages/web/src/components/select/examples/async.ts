import { createElement, ChevronsUpDown } from 'lucide'

import { createListCollection } from '@ark-ui/web/select'

import styles from 'styles/select.module.css'

function loadData() {
  return new Promise<string[]>((resolve) => {
    setTimeout(() => resolve(['React', 'Solid', 'Vue', 'Svelte', 'Angular', 'Ember']), 500)
  })
}

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-select class="${styles.Root}">
    <ark-select-label class="${styles.Label}">Framework</ark-select-label>
    <ark-select-control class="${styles.Control}">
      <ark-select-trigger>
        <button class="${styles.Trigger}">
          <ark-select-value-text class="${styles.ValueText}" placeholder="Select"></ark-select-value-text>
          <ark-select-indicator class="${styles.Indicator}">${createElement(ChevronsUpDown, { 'aria-hidden': 'true' }).outerHTML}</ark-select-indicator>
        </button>
      </ark-select-trigger>
    </ark-select-control>
    <ark-select-positioner class="${styles.Positioner}">
      <ark-select-content class="${styles.Content}">
        <div role="status" aria-live="polite" aria-atomic="true">
          <div class="${styles.Status}" hidden></div>
        </div>
        <ark-select-list class="${styles.List}">
          <template>
            <ark-select-item class="${styles.Item}">
              <ark-select-item-text class="${styles.ItemText}"></ark-select-item-text>
              <ark-select-item-indicator class="${styles.ItemIndicator}">✓</ark-select-item-indicator>
            </ark-select-item>
          </template>
        </ark-select-list>
      </ark-select-content>
    </ark-select-positioner>
  </ark-select>`

  const select = root.querySelector('ark-select')!
  const status = root.querySelector<HTMLElement>(`.${styles.Status}`)!
  let items: string[] | null = null

  const setStatus = (text: string) => {
    status.textContent = text
    status.hidden = !text
  }

  select.collection = createListCollection<string>({ items: [] })

  select.addEventListener('openchange', (event) => {
    if (!event.detail.open || items != null) return
    setStatus('Loading...')
    loadData()
      .then((data) => {
        items = data
        select.collection = createListCollection<string>({ items: data })
        setStatus('')
      })
      .catch((error: Error) => setStatus(`Error: ${error.message}`))
  })
}
