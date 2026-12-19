import { createElement, X } from 'lucide'

import '@ark-ui/web/drawer'

import styles from 'styles/drawer.module.css'

const closeIcon = createElement(X, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-drawer>
    <p class="${styles.SwipeHint}">Swipe up from the bottom edge of the screen to open the drawer.</p>
    <ark-drawer-swipe-area class="${styles.SwipeArea}"></ark-drawer-swipe-area>
    <ark-drawer-backdrop class="${styles.Backdrop}"></ark-drawer-backdrop>
    <ark-drawer-positioner class="${styles.Positioner}">
      <ark-drawer-content class="${styles.Content}">
        <ark-drawer-grabber class="${styles.Grabber}">
          <ark-drawer-grabber-indicator class="${styles.GrabberIndicator}"></ark-drawer-grabber-indicator>
        </ark-drawer-grabber>
        <ark-drawer-title class="${styles.Title}">Opened by swiping</ark-drawer-title>
        <ark-drawer-description class="${styles.Description}">Drag the drawer down or press Escape to close it.</ark-drawer-description>
        <ark-drawer-close-trigger><button class="${styles.CloseTrigger}" aria-label="Close">${closeIcon}</button></ark-drawer-close-trigger>
      </ark-drawer-content>
    </ark-drawer-positioner>
  </ark-drawer>`
}
