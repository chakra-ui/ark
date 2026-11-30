import { createElement, Eye, EyeOff } from 'lucide'

import '@ark-ui/web/password-input'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'

import styles from 'styles/password-input.module.css'

const icon = (node: typeof Eye) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-password-input class="${styles.Root}">
      <ark-password-input-label class="${styles.Label}">Password</ark-password-input-label>
      <ark-password-input-control class="${styles.Control}">
        <ark-password-input-input><input class="${styles.Input}" /></ark-password-input-input>
        <ark-password-input-visibility-trigger>
          <button class="${styles.VisibilityTrigger}">
            <ark-password-input-indicator class="${styles.Indicator}">${icon(Eye)}</ark-password-input-indicator>
            <ark-password-input-indicator class="${styles.Indicator}" fallback>${icon(EyeOff)}</ark-password-input-indicator>
          </button>
        </ark-password-input-visibility-trigger>
      </ark-password-input-control>
    </ark-password-input>
    <ark-field-helper-text class="${field.HelperText}">Enter your password</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Password is required</ark-field-error-text>
  </ark-field>`
}
