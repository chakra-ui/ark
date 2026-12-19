import '@ark-ui/web/drawer'

import styles from 'styles/drawer.module.css'

const action = (label: string, variant?: string) =>
  /* html */ `<ark-drawer-close-trigger><button class="${styles.ActionButton}"${variant ? ` data-variant="${variant}"` : ''}>${label}</button></ark-drawer-close-trigger>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-drawer>
    <ark-drawer-trigger><button class="${styles.Trigger}">Manage profile</button></ark-drawer-trigger>
    <ark-drawer-backdrop class="${styles.Backdrop}"></ark-drawer-backdrop>
    <ark-drawer-positioner class="${styles.Positioner}">
      <ark-drawer-content class="${styles.ActionSheet}" draggable="false">
        <div class="${styles.ActionGroup}">
          <ark-drawer-title class="${styles.ActionTitle}">Profile actions</ark-drawer-title>
          ${action('Edit profile')}
          ${action('Change avatar')}
          ${action('Delete account', 'danger')}
        </div>
        <div class="${styles.ActionGroup}">${action('Cancel', 'cancel')}</div>
      </ark-drawer-content>
    </ark-drawer-positioner>
  </ark-drawer>`
}
