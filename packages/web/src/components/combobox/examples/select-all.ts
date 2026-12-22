import { createElement, Check, ChevronsUpDown, Minus } from 'lucide'

import '@ark-ui/web/combobox'

import styles from 'styles/combobox.module.css'

interface Item {
  value: string
  label: string
}

const labels: Item[] = [
  { label: 'bug', value: 'bug' },
  { label: 'feature', value: 'feature' },
  { label: 'docs', value: 'docs' },
  { label: 'docs: examples', value: 'docs-examples' },
  { label: 'performance', value: 'performance' },
  { label: 'accessibility', value: 'accessibility' },
  { label: 'security', value: 'security' },
  { label: 'good first issue', value: 'good-first-issue' },
]

const icon = (node: typeof Check, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className && { class: className }) }).outerHTML

const item = ({ value, label }: Item) => /* html */ `
  <ark-combobox-item class="${styles.Item}" value="${value}">
    <ark-combobox-item-text class="${styles.ItemText}">${label}</ark-combobox-item-text>
    <ark-combobox-item-indicator class="${styles.ItemIndicator}">${icon(Check)}</ark-combobox-item-indicator>
  </ark-combobox-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-combobox class="${styles.Root}" multiple>
      <ark-combobox-label class="${styles.Label}">Labels</ark-combobox-label>
      <div class="${styles.Tags}" data-tags></div>
      <ark-combobox-control class="${styles.Control}">
        <ark-combobox-input><input class="${styles.Input}" placeholder="Filter labels" /></ark-combobox-input>
        <div class="${styles.Indicators}">
          <ark-combobox-trigger><button class="${styles.Trigger}">${icon(ChevronsUpDown)}</button></ark-combobox-trigger>
        </div>
      </ark-combobox-control>
      <ark-combobox-positioner class="${styles.Positioner}">
        <ark-combobox-content class="${styles.Content}">
          <ark-combobox-empty class="${styles.Empty}">No labels match</ark-combobox-empty>
          <ark-combobox-list class="${styles.List}">
            <ark-combobox-select-all class="${styles.SelectAll}">
              <span class="${styles.SelectAllCheck}">${icon(Check, styles.CheckMark)}${icon(Minus, styles.MixedMark)}</span>
              <span data-label>All labels</span>
            </ark-combobox-select-all>
            ${labels.map(item).join('')}
          </ark-combobox-list>
        </ark-combobox-content>
      </ark-combobox-positioner>
    </ark-combobox>`
  const el = root.querySelector('ark-combobox')!
  const tags = root.querySelector('[data-tags]')!
  const label = root.querySelector('[data-label]')!
  const renderTags = (value: string[]) => {
    tags.innerHTML = value.length
      ? value.map((v) => `<span class="${styles.Tag}">${labels.find((it) => it.value === v)?.label}</span>`).join('')
      : `<span class="${styles.TagPlaceholder}">No labels</span>`
  }
  renderTags([])
  el.addEventListener('valuechange', (event) => renderTags(event.detail.value))
  el.addEventListener('inputvaluechange', (event) => {
    label.textContent = event.detail.inputValue ? 'All matching labels' : 'All labels'
  })
}
