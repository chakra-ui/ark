import { createElement, Check, ChevronsUpDown, Minus, Plus } from 'lucide'

import { createListCollection } from '@ark-ui/web/select'

import button from 'styles/button.module.css'

import styles from 'styles/select.module.css'

const itemsBase = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Svelte', value: 'svelte', disabled: true },
  { label: 'Vue', value: 'vue' },
]

const icon = (node: typeof Check) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div>
    <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem">
      <button class="${button.Root}" type="button" data-step="1" aria-label="Increment">${icon(Plus)}</button>
      <button class="${button.Root}" type="button" data-step="-1" aria-label="Decrement">${icon(Minus)}</button>
    </div>
    <ark-select class="${styles.Root}" same-width>
      <ark-select-label class="${styles.Label}">Framework</ark-select-label>
      <ark-select-control class="${styles.Control}">
        <ark-select-trigger>
          <button class="${styles.Trigger}">
            <ark-select-value-text class="${styles.ValueText}" placeholder="Select a Framework"></ark-select-value-text>
            <ark-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-select-indicator>
          </button>
        </ark-select-trigger>
      </ark-select-control>
      <ark-select-positioner class="${styles.Positioner}">
        <ark-select-content class="${styles.Content}">
          <ark-select-list class="${styles.List}">
            <template data-group>
              <ark-select-item-group class="${styles.ItemGroup}">
                <ark-select-item-group-label class="${styles.ItemGroupLabel}"></ark-select-item-group-label>
              </ark-select-item-group>
            </template>
            <template>
              <ark-select-item class="${styles.Item}">
                <ark-select-item-text class="${styles.ItemText}"></ark-select-item-text>
                <ark-select-item-indicator class="${styles.ItemIndicator}">${icon(Check)}</ark-select-item-indicator>
              </ark-select-item>
            </template>
          </ark-select-list>
        </ark-select-content>
      </ark-select-positioner>
    </ark-select>
  </div>`

  const select = root.querySelector('ark-select')!
  let number = 0

  const update = () => {
    select.collection = createListCollection({
      items: itemsBase.map((item) => ({ ...item, label: `${item.label}-${number}` })),
      groupBy: () => 'Framework',
    })
  }

  for (const step of root.querySelectorAll<HTMLButtonElement>('[data-step]')) {
    step.addEventListener('click', () => {
      number += Number(step.dataset.step)
      update()
    })
  }
  update()
}
