import { createElement, ChevronsUpDown } from 'lucide'

import '@ark-ui/web/field'
import '@ark-ui/web/fieldset'
import '@ark-ui/web/select'

import field from 'styles/field.module.css'
import styles from 'styles/fieldset.module.css'
import select from 'styles/select.module.css'

const extensions = ['+1', '+44', '+49', '+41']

const item = (value: string) => /* html */ `
  <ark-select-item class="${select.Item}" value="${value}">
    <ark-select-item-text class="${select.ItemText}">${value}</ark-select-item-text>
  </ark-select-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-fieldset>
    <fieldset class="${styles.Root}">
      <ark-fieldset-legend class="${styles.Legend}">Mobile Number</ark-fieldset-legend>
      <div style="display: flex; align-items: flex-start; gap: 0.5rem">
        <ark-field>
          <ark-select class="${select.Root}" default-value="+1">
            <ark-select-control class="${select.Control}">
              <ark-select-trigger>
                <button class="${select.Trigger}">
                  <ark-select-value-text placeholder="Select"></ark-select-value-text>
                  ${createElement(ChevronsUpDown, { 'aria-hidden': 'true' }).outerHTML}
                </button>
              </ark-select-trigger>
            </ark-select-control>
            <ark-select-positioner class="${select.Positioner}">
              <ark-select-content class="${select.Content}">${extensions.map(item).join('')}</ark-select-content>
            </ark-select-positioner>
          </ark-select>
        </ark-field>
        <ark-field class="${field.Root}">
          <ark-field-input><input class="${field.Input}" /></ark-field-input>
        </ark-field>
      </div>
    </fieldset>
  </ark-fieldset>`
  const input = root.querySelector<HTMLInputElement>('ark-field-input input')
  const focusInput = () => setTimeout(() => input?.focus())
  root.querySelector('ark-fieldset-legend')?.addEventListener('click', focusInput)
  root.querySelector('ark-select')?.addEventListener('valuechange', focusInput)
}
