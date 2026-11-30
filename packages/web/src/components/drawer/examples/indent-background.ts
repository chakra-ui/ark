import { createElement, X } from 'lucide'

import '@ark-ui/web/drawer'

import styles from 'styles/drawer-indent.module.css'

const closeIcon = createElement(X, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-drawer-stack>
    <div class="${styles.Sandbox}">
      <ark-drawer-indent-background class="${styles.IndentBackground}"></ark-drawer-indent-background>
      <ark-drawer modal="false">
        <ark-drawer-indent class="${styles.Indent}">
          <div class="${styles.IndentCenter}">
            <ark-drawer-trigger><button class="${styles.Trigger}">Open Drawer</button></ark-drawer-trigger>
          </div>
        </ark-drawer-indent>
        <ark-drawer-backdrop class="${styles.Backdrop}"></ark-drawer-backdrop>
        <ark-drawer-positioner class="${styles.Positioner}">
          <ark-drawer-content class="${styles.Content}">
            <ark-drawer-grabber class="${styles.Grabber}">
              <ark-drawer-grabber-indicator class="${styles.GrabberIndicator}"></ark-drawer-grabber-indicator>
            </ark-drawer-grabber>
            <ark-drawer-title class="${styles.Title}">Notifications</ark-drawer-title>
            <ark-drawer-description class="${styles.Description}">You are all caught up. Good job!</ark-drawer-description>
            <ark-drawer-close-trigger><button class="${styles.CloseTrigger}" aria-label="Close">${closeIcon}</button></ark-drawer-close-trigger>
          </ark-drawer-content>
        </ark-drawer-positioner>
      </ark-drawer>
    </div>
  </ark-drawer-stack>`
}
