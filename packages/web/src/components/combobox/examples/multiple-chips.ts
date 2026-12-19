import { createElement, Check, X } from 'lucide'

import '@ark-ui/web/combobox'

import styles from 'styles/combobox.module.css'

const CHIP_LIMIT = 3

interface Framework {
  label: string
  value: string
}

const frameworks: Framework[] = [
  { label: 'Angular', value: 'angular' },
  { label: 'Astro', value: 'astro' },
  { label: 'Ember', value: 'ember' },
  { label: 'Next.js', value: 'next' },
  { label: 'Nuxt', value: 'nuxt' },
  { label: 'Qwik', value: 'qwik' },
  { label: 'React', value: 'react' },
  { label: 'Remix', value: 'remix' },
  { label: 'Solid', value: 'solid' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Vue', value: 'vue' },
]

const defaultValue = ['react', 'solid', 'svelte', 'vue']

const item = ({ value, label }: Framework) => /* html */ `
  <ark-combobox-item class="${styles.Item}" value="${value}">
    <ark-combobox-item-text class="${styles.ItemText}">${label}</ark-combobox-item-text>
    <ark-combobox-item-indicator class="${styles.ItemIndicator}">${createElement(Check, { 'aria-hidden': 'true' }).outerHTML}</ark-combobox-item-indicator>
  </ark-combobox-item>`

const chip = ({ value, label }: Framework) => /* html */ `
  <ark-combobox-chip class="${styles.Chip}" value="${value}">
    ${label}
    <ark-combobox-chip-remove-trigger><button class="${styles.ChipRemoveTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-combobox-chip-remove-trigger>
  </ark-combobox-chip>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-combobox class="${styles.Root}" multiple default-value="${defaultValue.join(',')}">
    <ark-combobox-label class="${styles.Label}">Frameworks</ark-combobox-label>
    <ark-combobox-control class="${styles.ChipControl}">
      <ark-combobox-chip-group class="${styles.ChipGroup}"></ark-combobox-chip-group>
      <ark-combobox-input>
        <input
          class="${styles.ChipInput}"
          placeholder="Add a framework"
          aria-description="Press Backspace to select the last chip, then Backspace again to remove it"
        />
      </ark-combobox-input>
    </ark-combobox-control>
    <ark-combobox-positioner class="${styles.Positioner}">
      <ark-combobox-content class="${styles.Content}">
        <ark-combobox-empty class="${styles.Empty}">No frameworks found</ark-combobox-empty>
        <ark-combobox-list class="${styles.List}">${frameworks.map(item).join('')}</ark-combobox-list>
      </ark-combobox-content>
    </ark-combobox-positioner>
  </ark-combobox>`

  const combobox = root.querySelector('ark-combobox')!
  const group = root.querySelector('ark-combobox-chip-group')!

  const renderChips = (value: string[]) => {
    const selected = frameworks.filter((framework) => value.includes(framework.value))
    const visible = selected.slice(0, CHIP_LIMIT)
    const hidden = selected.length - visible.length
    group.innerHTML =
      visible.map(chip).join('') + (hidden > 0 ? `<span class="${styles.ChipOverflow}">+${hidden} more</span>` : '')
  }

  combobox.addEventListener('valuechange', (event) => renderChips(event.detail.value))
  renderChips(defaultValue)
}
