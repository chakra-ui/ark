import { createElement, X } from 'lucide'

import { createToaster } from '@ark-ui/web/toast'

import button from 'styles/button.module.css'

import styles from 'styles/toast.module.css'

const store = createToaster({ placement: 'bottom-end', gap: 24 })

let count = 0

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.innerHTML = /* html */ `
    <button type="button" class="${button.Root}">Add to cart</button>
    <ark-toaster>
      <template>
        <ark-toast class="${styles.Root}">
          <ark-toast-title class="${styles.Title}"></ark-toast-title>
          <ark-toast-description class="${styles.Description}"></ark-toast-description>
          <ark-toast-action-trigger><button class="${styles.ActionTrigger}"></button></ark-toast-action-trigger>
          <ark-toast-close-trigger><button class="${styles.CloseTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-toast-close-trigger>
        </ark-toast>
      </template>
    </ark-toaster>`
  host.querySelector('ark-toaster')!.toaster = store
  host.querySelector('button')!.addEventListener('click', () => {
    count++
    store.create({
      id: 'cart',
      title: count === 1 ? '1 item in your cart' : `${count} items in your cart`,
      description: 'Trail running shoes, size 42',
      action: { label: 'View cart', onClick: () => {} },
    })
  })
  root.replaceChildren(host)
}
