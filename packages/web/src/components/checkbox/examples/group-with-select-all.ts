import { createElement, Check, Minus } from 'lucide'

import '@ark-ui/web/checkbox'

import styles from 'styles/checkbox.module.css'

interface Framework {
  label: string
  value: string
  disabled?: boolean
}

const frameworks: Framework[] = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
  { label: 'Qwik', value: 'qwik', disabled: true },
]

const enabled = frameworks.filter((item) => !item.disabled).map((item) => item.value)

const checkIcon = createElement(Check, { 'aria-hidden': 'true' }).outerHTML

const minusIcon = createElement(Minus, { 'aria-hidden': 'true' }).outerHTML

const json = (value: string[]) => JSON.stringify(value)

const checkbox = ({ label, value, checked, disabled }: Framework & { checked?: boolean }) => /* html */ `
  <ark-checkbox value="${value}" ${checked === undefined ? '' : `checked="${checked}"`} ${disabled ? 'disabled' : ''}>
    <label class="${styles.Root}">
      <ark-checkbox-control class="${styles.Control}">
        <ark-checkbox-indicator class="${styles.Indicator}">${checkIcon}</ark-checkbox-indicator>
        <ark-checkbox-indicator class="${styles.Indicator}" indeterminate>${minusIcon}</ark-checkbox-indicator>
      </ark-checkbox-control>
      <ark-checkbox-label class="${styles.Label}">${label}</ark-checkbox-label>
      <ark-checkbox-hidden-input></ark-checkbox-hidden-input>
    </label>
  </ark-checkbox>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div style="display: flex; flex-direction: column; gap: 10px">
      <output>Selected: []</output>
      ${checkbox({ label: 'JSX Frameworks', value: 'all', checked: false })}
      <ark-checkbox-group class="${styles.Group}" value="" name="framework" style="margin-inline-start: 1rem">
        ${frameworks.map(checkbox).join('')}
      </ark-checkbox-group>
    </div>`
  const all = root.querySelector('ark-checkbox')!
  const el = root.querySelector('ark-checkbox-group')!
  let current: string[] = []
  const sync = (value: string[]) => {
    current = value
    el.setAttribute('value', value.join(','))
    const selected = enabled.filter((v) => value.includes(v)).length
    const allSelected = selected === enabled.length
    all.setAttribute('checked', selected > 0 && !allSelected ? 'indeterminate' : String(allSelected))
    root.querySelector('output')!.textContent = `Selected: ${json(value)}`
  }
  all.addEventListener('checkedchange', (event) => {
    if (event.target !== all) return
    const { checked } = event.detail
    const locked = current.filter((v) => !enabled.includes(v))
    sync(checked === true ? [...locked, ...enabled] : locked)
  })
  el.addEventListener('valuechange', (event) => sync(event.detail.value))
}
