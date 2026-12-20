import { createElement, Check, ChevronRight, ChevronsUpDown, X } from 'lucide'

import '@ark-ui/web/cascade-select'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'
import styles from 'styles/cascade-select.module.css'

const locations = [
  {
    value: 'americas',
    label: 'Americas',
    children: [
      {
        value: 'us',
        label: 'United States',
        children: [
          { value: 'new-york', label: 'New York' },
          { value: 'california', label: 'California' },
        ],
      },
      {
        value: 'canada',
        label: 'Canada',
        children: [
          { value: 'ontario', label: 'Ontario' },
          { value: 'quebec', label: 'Quebec' },
        ],
      },
    ],
  },
  {
    value: 'europe',
    label: 'Europe',
    children: [
      {
        value: 'france',
        label: 'France',
        children: [
          { value: 'paris', label: 'Paris' },
          { value: 'lyon', label: 'Lyon' },
        ],
      },
      {
        value: 'germany',
        label: 'Germany',
        children: [
          { value: 'berlin', label: 'Berlin' },
          { value: 'munich', label: 'Munich' },
        ],
      },
    ],
  },
]

const icon = (node: typeof Check, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className && { class: className }) }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-field class="${field.Root}">
      <ark-cascade-select class="${styles.Root}">
        <script type="application/json">${JSON.stringify(locations)}</script>
        <ark-cascade-select-label class="${styles.Label}">Location</ark-cascade-select-label>
        <ark-cascade-select-control class="${styles.Control}">
          <ark-cascade-select-trigger>
            <button class="${styles.Trigger}">
              <ark-cascade-select-value-text class="${styles.ValueText}" placeholder="Select a location"></ark-cascade-select-value-text>
              <ark-cascade-select-indicator class="${styles.Indicator}">${icon(ChevronsUpDown)}</ark-cascade-select-indicator>
            </button>
          </ark-cascade-select-trigger>
          <ark-cascade-select-clear-trigger>
            <button class="${styles.ClearTrigger}" aria-label="Clear">${icon(X)}</button>
          </ark-cascade-select-clear-trigger>
        </ark-cascade-select-control>
        <ark-cascade-select-positioner>
          <ark-cascade-select-content class="${styles.Content}">
            <ark-cascade-select-list class="${styles.List}">
              <template>
                <ark-cascade-select-item class="${styles.Item}">
                  <ark-cascade-select-item-text class="${styles.ItemText}"></ark-cascade-select-item-text>
                  <ark-cascade-select-item-indicator class="${styles.ItemIndicator}">${icon(Check)}</ark-cascade-select-item-indicator>
                </ark-cascade-select-item>
              </template>
              <template data-branch>
                <ark-cascade-select-item class="${styles.Item}">
                  <ark-cascade-select-item-text class="${styles.ItemText}"></ark-cascade-select-item-text>
                  ${icon(ChevronRight, styles.BranchIndicator)}
                </ark-cascade-select-item>
              </template>
            </ark-cascade-select-list>
          </ark-cascade-select-content>
        </ark-cascade-select-positioner>
      </ark-cascade-select>
      <ark-field-helper-text class="${field.HelperText}">Additional Info</ark-field-helper-text>
      <ark-field-error-text class="${field.ErrorText}">Error Info</ark-field-error-text>
    </ark-field>`
}
