import { createElement, X } from 'lucide'

import '@ark-ui/web/tags-input'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'

import styles from 'styles/tags-input.module.css'

const icon = (node: typeof X) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-tags-input class="${styles.Root}">
      <ark-tags-input-label class="${styles.Label}">Frameworks</ark-tags-input-label>
      <ark-tags-input-control class="${styles.Control}">
        <template>
          <ark-tags-input-item class="${styles.Item}">
            <ark-tags-input-item-preview class="${styles.ItemPreview}">
              <ark-tags-input-item-text class="${styles.ItemText}"></ark-tags-input-item-text>
              <ark-tags-input-item-delete-trigger><button class="${styles.ItemDeleteTrigger}">${icon(X)}</button></ark-tags-input-item-delete-trigger>
            </ark-tags-input-item-preview>
            <ark-tags-input-item-input><input class="${styles.ItemInput}" /></ark-tags-input-item-input>
          </ark-tags-input-item>
        </template>
        <ark-tags-input-input><input class="${styles.Input}" placeholder="Add Framework" /></ark-tags-input-input>
        <ark-tags-input-clear-trigger><button class="${styles.ClearTrigger}">${icon(X)}</button></ark-tags-input-clear-trigger>
      </ark-tags-input-control>
      <ark-tags-input-hidden-input></ark-tags-input-hidden-input>
    </ark-tags-input>
    <ark-field-helper-text class="${field.HelperText}">Additional Info</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Error Info</ark-field-error-text>
  </ark-field>`
}
