import { createElement, ArrowUpDown, Filter, Share2 } from 'lucide'

import '@ark-ui/web/segment-group'
import '@ark-ui/web/toolbar'

import segment from 'styles/segment-group.module.css'
import styles from 'styles/toolbar.module.css'

const icon = (node: typeof Filter) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const views = ['List', 'Board', 'Calendar']

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" aria-label="Project">
      <ark-toolbar-item value="filter"><button class="${styles.Item}">${icon(Filter)} Filter</button></ark-toolbar-item>
      <ark-toolbar-item value="sort"><button class="${styles.Item}">${icon(ArrowUpDown)} Sort</button></ark-toolbar-item>
      <ark-toolbar-separator class="${styles.Separator}"></ark-toolbar-separator>
      <ark-segment-group class="${segment.Root}" aria-label="View" default-value="Board">
        <ark-segment-group-indicator class="${segment.Indicator}"></ark-segment-group-indicator>
        ${views
          .map(
            (view) => /* html */ `
          <ark-segment-group-item value="${view}">
            <button class="${segment.Item}"><ark-segment-group-item-text class="${segment.ItemText}">${view}</ark-segment-group-item-text></button>
          </ark-segment-group-item>`,
          )
          .join('')}
      </ark-segment-group>
      <ark-toolbar-separator class="${styles.Separator}"></ark-toolbar-separator>
      <ark-toolbar-item value="share"><button class="${styles.Item}">${icon(Share2)} Share</button></ark-toolbar-item>
    </ark-toolbar>
    <p class="${styles.Status}">Showing tasks as a board</p>`

  const status = host.querySelector('p')!
  host.querySelector('ark-segment-group')!.addEventListener('valuechange', (event) => {
    status.textContent = `Showing tasks as a ${event.detail.value?.toLowerCase()}`
  })
  root.replaceChildren(host)
}
