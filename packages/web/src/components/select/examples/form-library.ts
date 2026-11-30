import { createElement, Check, ChevronsUpDown, X } from 'lucide'

import '@ark-ui/web/select'

import button from 'styles/button.module.css'

import styles from 'styles/select.module.css'

const frameworks = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
]

const icon = (node: typeof Check) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const item = ({ value, label }: (typeof frameworks)[number]) => /* html */ `
  <ark-select-item class="${styles.Item}" value="${value}">
    <ark-select-item-text class="${styles.ItemText}">${label}</ark-select-item-text>
    <ark-select-item-indicator class="${styles.ItemIndicator}">${icon(Check)}</ark-select-item-indicator>
  </ark-select-item>`

export function mount(container: HTMLElement) {
  container.innerHTML = /* html */ `
    <div style="margin-bottom: 1rem">Value is <span data-value>solid</span></div>
    <form class="stack">
      <ark-select class="${styles.Root}" name="value" value="solid">
        <ark-select-label class="${styles.Label}">Framework</ark-select-label>
        <ark-select-control class="${styles.Control}">
          <ark-select-trigger>
            <button class="${styles.Trigger}"><ark-select-value-text class="${styles.ValueText}" placeholder="Select a Framework"></ark-select-value-text></button>
          </ark-select-trigger>
          <div class="${styles.Indicators}">
            <ark-select-clear-trigger><button class="${styles.ClearTrigger}">${icon(X)}</button></ark-select-clear-trigger>
            <ark-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-select-indicator>
          </div>
        </ark-select-control>
        <ark-select-positioner class="${styles.Positioner}">
          <ark-select-content class="${styles.Content}">
            <ark-select-list class="${styles.List}">
              <ark-select-item-group class="${styles.ItemGroup}" name="frameworks">
                <ark-select-item-group-label class="${styles.ItemGroupLabel}">Frameworks</ark-select-item-group-label>
                ${frameworks.map(item).join('')}
              </ark-select-item-group>
            </ark-select-list>
          </ark-select-content>
        </ark-select-positioner>
      </ark-select>
      <button class="${button.Root}" style="margin-top: 1rem" type="submit">Submit</button>
      <output>Submitted: none</output>
    </form>`
  const select = container.querySelector('ark-select')!
  const valueLabel = container.querySelector('[data-value]')!
  select.addEventListener('valuechange', (event) => {
    const [value = ''] = event.detail.value
    select.setAttribute('value', value)
    valueLabel.textContent = value || 'undefined'
  })
  container.querySelector('form')!.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.target as HTMLFormElement))
    container.querySelector('output')!.textContent = `Submitted: ${JSON.stringify(data)}`
  })
}
