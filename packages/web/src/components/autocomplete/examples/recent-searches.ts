import { createElement, History, Search } from 'lucide'

import { createListCollection } from '@ark-ui/web/autocomplete'
import { createFilter } from '@ark-ui/web/locale'

import styles from 'styles/autocomplete.module.css'

const { contains } = createFilter({ sensitivity: 'base' })

const recent = ['react hooks', 'tailwind grid', 'web components']
const topics = [...recent, 'react server components', 'tailwind colors', 'vue router', 'web vitals']

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}" open-on-click filter="none">
    <ark-autocomplete-label class="${styles.Label}">Search docs</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" type="search" placeholder="Search docs" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-empty class="${styles.Empty}">No topics found</ark-autocomplete-empty>
        <ark-autocomplete-list class="${styles.List}" manual>
          <ark-autocomplete-item-group class="${styles.ItemGroup}">
            <ark-autocomplete-item-group-label class="${styles.ItemGroupLabel}"></ark-autocomplete-item-group-label>
          </ark-autocomplete-item-group>
        </ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`

  const autocomplete = root.querySelector('ark-autocomplete')!
  const label = root.querySelector('ark-autocomplete-item-group-label')!
  const group = root.querySelector('ark-autocomplete-item-group')!

  const update = (value: string) => {
    const showRecent = value.trim() === ''
    const collection = createListCollection({
      items: showRecent ? recent : topics.filter((topic) => contains(topic, value)),
    })
    autocomplete.collection = collection
    label.textContent = showRecent ? 'Recent searches' : 'Topics'
    const icon = createElement(showRecent ? History : Search, { 'aria-hidden': 'true' }).outerHTML
    for (const node of group.querySelectorAll('ark-autocomplete-item')) node.remove()
    const markup = collection.items
      .map(
        (topic) => /* html */ `
        <ark-autocomplete-item class="${styles.Item}" value="${topic}">
          ${icon}
          <ark-autocomplete-item-text class="${styles.ItemText}">${topic}</ark-autocomplete-item-text>
        </ark-autocomplete-item>`,
      )
      .join('')
    group.insertAdjacentHTML('beforeend', markup)
  }

  autocomplete.addEventListener('valuechange', (event) => update(event.detail.value))
  update('')
}
