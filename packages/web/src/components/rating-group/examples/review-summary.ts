import { createElement, Star } from 'lucide'

import '@ark-ui/web/rating-group'

import styles from 'styles/rating-group.module.css'

const average = 4.5
const reviews = 128

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-rating-group class="${styles.Summary}" value="${average}" step="0.5" readonly>
    <ark-rating-group-label class="${styles.Label}">Customer rating</ark-rating-group-label>
    <div class="${styles.Score}">
      <strong>${average}</strong>
      <ark-rating-group-control class="${styles.Control}">
        <template>
          <ark-rating-group-item class="${styles.Item}">
            <ark-rating-group-item-indicator class="${styles.ItemIndicator}">
              ${createElement(Star, { 'aria-hidden': 'true', 'data-bg': '' }).outerHTML}
              ${createElement(Star, { 'aria-hidden': 'true', 'data-fg': '', fill: 'currentColor' }).outerHTML}
            </ark-rating-group-item-indicator>
          </ark-rating-group-item>
        </template>
      </ark-rating-group-control>
    </div>
    <small>Based on ${reviews} reviews</small>
  </ark-rating-group>`
}
