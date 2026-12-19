import { createElement, ChevronDown } from 'lucide'

import '@ark-ui/web/accordion'

import styles from 'styles/accordion.module.css'

const items = [
  {
    value: 'shipping',
    title: 'How long does shipping take?',
    content: 'Orders arrive in 3 to 5 business days. Express delivery takes 1 to 2 business days.',
  },
  {
    value: 'returns',
    title: 'What is the return policy?',
    content: 'Return any unworn item within 30 days for a full refund.',
  },
  {
    value: 'warranty',
    title: 'Do products come with a warranty?',
    content: 'Every product has a two-year warranty against manufacturing defects.',
  },
]

const item = ({ value, title, content }: (typeof items)[number]) => /* html */ `
  <ark-accordion-item class="${styles.Item}" value="${value}">
    <ark-accordion-item-header class="${styles.ItemHeader}">
      <ark-accordion-item-trigger>
        <button class="${styles.ItemTrigger}">
          ${title}
          <ark-accordion-item-indicator class="${styles.ItemIndicator}">${createElement(ChevronDown, { 'aria-hidden': 'true' }).outerHTML}</ark-accordion-item-indicator>
        </button>
      </ark-accordion-item-trigger>
    </ark-accordion-item-header>
    <ark-accordion-item-content class="${styles.ItemContent}"><div class="${styles.ItemBody}">${content}</div></ark-accordion-item-content>
  </ark-accordion-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-accordion class="${styles.Root}" multiple hidden-until-found>
      ${items.map(item).join('')}
    </ark-accordion>`
}
