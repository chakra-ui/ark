import '@ark-ui/web/tabs'

import styles from 'styles/tabs.module.css'

const items = [
  { value: 'overview', label: 'Overview', content: 'A quick summary of your project and its recent activity.' },
  { value: 'activity', label: 'Activity', content: 'Commits, comments and reviews from the last 30 days.' },
  { value: 'settings', label: 'Settings', content: 'Manage the project name, visibility and members.' },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tabs class="${styles.Root}" default-value="overview">
      <ark-tabs-list class="${styles.List}">
        ${items
          .map(
            (item) =>
              /* html */ `<ark-tabs-trigger value="${item.value}"><button class="${styles.TriggerIndicator}">${item.label}</button></ark-tabs-trigger>`,
          )
          .join('')}
        <ark-tabs-indicator class="${styles.Indicator}"></ark-tabs-indicator>
      </ark-tabs-list>
      <div class="${styles.Panels}">
        ${items
          .map(
            (item) =>
              /* html */ `<ark-tabs-content class="${styles.AnimatedContent}" value="${item.value}">${item.content}</ark-tabs-content>`,
          )
          .join('')}
      </div>
    </ark-tabs>`
}
