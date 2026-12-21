import { createElement, Kanban, LayoutGrid, List } from 'lucide'

import '@ark-ui/web/toggle-group'

import styles from 'styles/toggle-group.module.css'

const views = [
  { value: 'list', label: 'List', icon: List },
  { value: 'grid', label: 'Grid', icon: LayoutGrid },
  { value: 'board', label: 'Board', icon: Kanban },
]

const tasks = [
  { title: 'Write release notes', status: 'doing' },
  { title: 'Review PR #482', status: 'todo' },
  { title: 'Update onboarding copy', status: 'done' },
  { title: 'Fix flaky upload test', status: 'todo' },
]

const statusLabel: Record<string, string> = { todo: 'To do', doing: 'In progress', done: 'Done' }

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Views
  host.innerHTML = /* html */ `
    <ark-toggle-group class="${styles.Root}" value="list" deselectable="false" aria-label="Task view">
      ${views
        .map(
          (view) =>
            `<ark-toggle-group-item value="${view.value}"><button class="${styles.Item}" aria-label="${view.label}">${createElement(view.icon, { 'aria-hidden': 'true' }).outerHTML}</button></ark-toggle-group-item>`,
        )
        .join('')}
    </ark-toggle-group>
    <ul class="${styles.Tasks}" data-view="list">
      ${tasks
        .map(
          (task) =>
            `<li class="${styles.Task}" data-status="${task.status}">${task.title}<span class="${styles.TaskStatus}">${statusLabel[task.status]}</span></li>`,
        )
        .join('')}
    </ul>`
  const group = host.querySelector('ark-toggle-group')!
  const list = host.querySelector('ul')!
  group.addEventListener('valuechange', (event) => {
    const [view] = event.detail.value
    group.setAttribute('value', view)
    list.dataset.view = view
  })
  root.replaceChildren(host)
}
