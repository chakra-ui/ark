import { createElement, X } from 'lucide'

import { createToaster, type ToastOptions } from '@ark-ui/web/toast'

import button from 'styles/button.module.css'

import styles from 'styles/toast.module.css'

const store = createToaster({ placement: 'bottom-end', gap: 24 })

const deploys = [
  { branch: 'main', commit: 'a1b2c3d', message: 'Fix checkout total', author: 'Ana Lima' },
  { branch: 'feat/search', commit: '9f8e7d6', message: 'Add search filters', author: 'Jon Park' },
]

let deployCount = 0

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

const fillDeploy = (element: HTMLElement, toast: ToastOptions<string>) => {
  const meta = toast.meta
  if (!meta) return
  element.querySelector<HTMLElement>('[data-avatar]')!.textContent = initials(meta.author)
  element.querySelector<HTMLElement>('code')!.textContent = meta.commit
  element.querySelector<HTMLElement>('[data-message]')!.textContent = ` ${meta.message}`
  element.querySelector<HTMLElement>('[data-info]')!.textContent = `${meta.branch} · ${meta.author}`
}

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.innerHTML = /* html */ `
    <button type="button" class="${button.Root}">Deploy</button>
    <ark-toaster>
      <template>
        <ark-toast class="${styles.Root}">
          <ark-toast-title class="${styles.Title}"></ark-toast-title>
          <div class="${styles.Deploy}">
            <span class="${styles.Avatar}" data-avatar aria-hidden="true"></span>
            <div>
              <p class="${styles.DeployCommit}"><code></code><span data-message></span></p>
              <p class="${styles.DeployInfo}" data-info></p>
            </div>
          </div>
          <ark-toast-action-trigger><button class="${styles.ActionTrigger}"></button></ark-toast-action-trigger>
          <ark-toast-close-trigger><button class="${styles.CloseTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-toast-close-trigger>
        </ark-toast>
      </template>
    </ark-toaster>`
  const toaster = host.querySelector('ark-toaster')!
  toaster.toaster = store
  toaster.addEventListener('toastchange', (event) => fillDeploy(event.detail.element, event.detail.toast))
  host.querySelector('button')!.addEventListener('click', () => {
    const meta = deploys[deployCount++ % deploys.length]
    store.create({
      title: 'Deployed to production',
      meta,
      action: { label: 'View logs', onClick: () => {} },
    })
  })
  root.replaceChildren(host)
}
