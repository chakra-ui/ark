import { createElement, Check } from 'lucide'

import { createListCollection } from '@ark-ui/web/combobox'

import styles from 'styles/combobox.module.css'

interface Character {
  name: string
  height: string
  mass: string
  created: string
  edited: string
  url: string
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]!)

const characterItem = (item: Character) => /* html */ `
  <ark-combobox-item class="${styles.Item}" value="${escapeHtml(item.name)}">
    <ark-combobox-item-text class="${styles.ItemText}">${escapeHtml(`${item.name} - ${item.height}cm / ${item.mass}kg`)}</ark-combobox-item-text>
    <ark-combobox-item-indicator class="${styles.ItemIndicator}">${createElement(Check, { 'aria-hidden': 'true' }).outerHTML}</ark-combobox-item-indicator>
  </ark-combobox-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-combobox class="${styles.Root}" filter="none" default-value="C-3PO">
    <ark-combobox-label class="${styles.Label}">Search Star Wars Characters</ark-combobox-label>
    <ark-combobox-control class="${styles.Control}">
      <ark-combobox-input><input class="${styles.Input}" placeholder="e.g. Luke" /></ark-combobox-input>
    </ark-combobox-control>
    <ark-combobox-positioner class="${styles.Positioner}">
      <ark-combobox-content class="${styles.Content}">
        <ark-combobox-list class="${styles.List}" manual></ark-combobox-list>
      </ark-combobox-content>
    </ark-combobox-positioner>
  </ark-combobox>`

  const combobox = root.querySelector('ark-combobox')!
  const list = root.querySelector('ark-combobox-list')!
  let hydrated = false
  let controller: AbortController | undefined

  const show = (html: string) => {
    list.innerHTML = html
  }

  const load = async (search: string) => {
    controller?.abort()
    controller = new AbortController()
    const { signal } = controller
    show(/* html */ `<span style="padding: 0.5rem">Loading...</span>`)

    try {
      const response = await fetch(`https://swapi.py4e.com/api/people/?search=${encodeURIComponent(search)}`, {
        signal,
      })
      const data: { results: Character[] } = await response.json()
      if (signal.aborted) return

      combobox.collection = createListCollection({
        items: data.results,
        itemToString: (item) => item.name,
        itemToValue: (item) => item.name,
      })
      show(data.results.map(characterItem).join(''))

      if (combobox.value.length && data.results.length && !hydrated) {
        combobox.syncSelectedItems()
        hydrated = true
      }
    } catch (error) {
      if (signal.aborted) return
      show(/* html */ `<span style="padding: 0.5rem">${escapeHtml((error as Error).message)}</span>`)
    }
  }

  combobox.addEventListener('inputvaluechange', (event) => load(event.detail.inputValue))
  load('')
}
