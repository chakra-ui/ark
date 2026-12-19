import { createElement, Eye, EyeOff } from 'lucide'

import '@ark-ui/web/password-input'

import styles from 'styles/password-input.module.css'

const icon = (node: typeof Eye) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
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
    <span class="${styles.CapsLockWarning}" hidden>Caps Lock is on</span>
  </ark-password-input>`

  const passwordInput = root.querySelector('ark-password-input')!
  const warning = root.querySelector<HTMLElement>(`.${styles.CapsLockWarning}`)!
  // The root reflects the machine's caps lock state as `data-capslock`
  new MutationObserver(() => {
    warning.hidden = !passwordInput.hasAttribute('data-capslock')
  }).observe(passwordInput, { attributeFilter: ['data-capslock'] })
}
