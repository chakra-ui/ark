import '@ark-ui/web/tabs'

import styles from 'styles/tabs.module.css'

interface Section {
  value: string
  label: string
  body: string
}

const sections: Section[] = [
  { value: 'overview', label: 'Overview', body: 'Readme, recent releases and contributors.' },
  { value: 'issues', label: 'Issues', body: '12 open issues, 3 labeled as bugs.' },
  { value: 'pulls', label: 'Pull requests', body: '4 open pull requests waiting for review.' },
  { value: 'settings', label: 'Settings', body: 'Branch rules, webhooks and access.' },
]

const trigger = ({ value, label }: Section) => /* html */ `
  <ark-tabs-trigger value="${value}">
    <button class="${styles.TriggerIndicator}">${label}</button>
  </ark-tabs-trigger>`

const content = ({ value, body }: Section) =>
  /* html */ `<ark-tabs-content class="${styles.Content}" value="${value}">${body}</ark-tabs-content>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tabs class="${styles.Root}" default-value="overview" preview-on-hover>
      <ark-tabs-list class="${styles.List}">
        ${sections.map(trigger).join('')}
        <ark-tabs-indicator class="${styles.Indicator}"></ark-tabs-indicator>
      </ark-tabs-list>
      ${sections.map(content).join('')}
    </ark-tabs>`
}
