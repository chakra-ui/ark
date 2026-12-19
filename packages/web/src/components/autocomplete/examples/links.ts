import '@ark-ui/web/autocomplete'

import styles from 'styles/autocomplete.module.css'

interface Resource {
  label: string
  href: string
  value: string
}

const resources: Resource[] = [
  { label: 'GitHub', href: 'https://github.com', value: 'github' },
  { label: 'MDN Web Docs', href: 'https://developer.mozilla.org', value: 'mdn' },
  { label: 'npm', href: 'https://www.npmjs.com', value: 'npm' },
  { label: 'React', href: 'https://react.dev', value: 'react' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com', value: 'stackoverflow' },
  { label: 'TypeScript', href: 'https://www.typescriptlang.org', value: 'typescript' },
]

const link = ({ label, href, value }: Resource) => /* html */ `
  <ark-autocomplete-item value="${value}">
    <a class="${styles.Item}" href="${href}">
      <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
    </a>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-autocomplete class="${styles.Root}">
    <ark-autocomplete-label class="${styles.Label}">Developer resources</ark-autocomplete-label>
    <ark-autocomplete-control class="${styles.Control}">
      <ark-autocomplete-input><input class="${styles.Input}" placeholder="e.g. GitHub" /></ark-autocomplete-input>
    </ark-autocomplete-control>
    <ark-autocomplete-positioner class="${styles.Positioner}">
      <ark-autocomplete-content class="${styles.Content}">
        <ark-autocomplete-list class="${styles.List}">${resources.map(link).join('')}</ark-autocomplete-list>
      </ark-autocomplete-content>
    </ark-autocomplete-positioner>
  </ark-autocomplete>`
}
