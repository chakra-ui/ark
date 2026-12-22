import { createElement, Link, X } from 'lucide'

import { createToaster } from '@ark-ui/web/toast'

import button from 'styles/button.module.css'

import styles from 'styles/toast.module.css'

const toaster = createToaster({ placement: 'bottom-end', overlap: true, gap: 16 })

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.innerHTML = /* html */ `
    <button type="button" class="${button.Root}">${createElement(Link, { 'aria-hidden': 'true' }).outerHTML} Copy invite link</button>
    <ark-toaster>
      <template>
        <ark-toast class="${styles.Root}">
          <ark-toast-title class="${styles.Title}"></ark-toast-title>
          <ark-toast-description class="${styles.Description}"></ark-toast-description>
          <ark-toast-close-trigger><button class="${styles.CloseTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-toast-close-trigger>
          <div class="${styles.Progress}"><div class="${styles.ProgressBar}"></div></div>
        </ark-toast>
      </template>
    </ark-toaster>`
  host.querySelector('ark-toaster')!.toaster = toaster
  host.querySelector('button')!.addEventListener('click', () => {
    toaster.create({
      title: 'Invite link copied',
      description: 'Anyone with the link can join the workspace.',
      duration: 6000,
    })
  })
  root.replaceChildren(host)
}
