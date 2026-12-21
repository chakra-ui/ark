import { createElement, File, Folder, GitFork, Search } from 'lucide'

import '@ark-ui/web/tabs'

import styles from 'styles/tabs.module.css'

const icon = (node: typeof Folder) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const files = ['src/app.tsx', 'src/routes.tsx', 'src/styles.css', 'package.json']

const changes = [
  { file: 'src/app.tsx', status: 'M' },
  { file: 'src/routes.tsx', status: 'A' },
]

const triggers = [
  { value: 'explorer', label: 'Explorer', icon: Folder },
  { value: 'search', label: 'Search', icon: Search },
  { value: 'changes', label: 'Source control', icon: GitFork },
]

const trigger = (item: (typeof triggers)[number]) => /* html */ `
  <ark-tabs-trigger value="${item.value}">
    <button class="${styles.Trigger}" aria-label="${item.label}">${icon(item.icon)}</button>
  </ark-tabs-trigger>`

const fileRow = (file: string, status?: string) => /* html */ `
  <span class="${styles.FileRow}">
    ${icon(File)}${file}${status ? `<span class="${styles.FileStatus}">${status}</span>` : ''}
  </span>`

const code = 'export function App() {\n  return &lt;Routes /&gt;\n}'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-tabs class="${styles.Workbench}" orientation="vertical" deselectable value="explorer">
      <ark-tabs-list class="${styles.ActivityBar}" aria-label="Side bar">${triggers.map(trigger).join('')}</ark-tabs-list>

      <ark-tabs-content class="${styles.SidePanel}" value="explorer">
        <h3 class="${styles.PanelTitle}">Explorer</h3>
        ${files.map((file) => fileRow(file)).join('')}
      </ark-tabs-content>
      <ark-tabs-content class="${styles.SidePanel}" value="search">
        <h3 class="${styles.PanelTitle}">Search</h3>
        <input class="${styles.SearchInput}" placeholder="Search files" aria-label="Search files" />
      </ark-tabs-content>
      <ark-tabs-content class="${styles.SidePanel}" value="changes">
        <h3 class="${styles.PanelTitle}">Source control</h3>
        ${changes.map((change) => fileRow(change.file, change.status)).join('')}
      </ark-tabs-content>

      <div class="${styles.Editor}">
        <div class="${styles.EditorTab}">src/app.tsx</div>
        <pre class="${styles.EditorBody}">${code}</pre>
      </div>
    </ark-tabs>`
  const el = root.querySelector('ark-tabs')!
  el.addEventListener('valuechange', (event) => {
    el.setAttribute('value', event.detail.value ?? '')
  })
}
