import { ChevronDown, ChevronRight, createElement } from 'lucide'

import '@ark-ui/web/navigation-menu'

import styles from 'styles/navigation-menu-nested.module.css'

const icon = (node: typeof ChevronDown) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const categories = [
  {
    value: 'overlays',
    label: 'Overlays',
    links: [
      { href: '#dialog', title: 'Dialog' },
      { href: '#popover', title: 'Popover' },
      { href: '#tooltip', title: 'Tooltip' },
    ],
  },
  {
    value: 'forms',
    label: 'Forms',
    links: [
      { href: '#checkbox', title: 'Checkbox' },
      { href: '#number-input', title: 'Number Input' },
      { href: '#select', title: 'Select' },
    ],
  },
  {
    value: 'navigation',
    label: 'Navigation',
    links: [
      { href: '#menu', title: 'Menu' },
      { href: '#steps', title: 'Steps' },
      { href: '#tabs', title: 'Tabs' },
    ],
  },
]

const subItems = () =>
  categories
    .map(
      (category) => /* html */ `
      <ark-navigation-menu-item value="${category.value}">
        <ark-navigation-menu-trigger>
          <button class="${styles.SubTrigger}">${category.label}${icon(ChevronRight)}</button>
        </ark-navigation-menu-trigger>
        <ark-navigation-menu-content class="${styles.SubContent}">
          ${category.links
            .map(
              (link) =>
                /* html */ `<ark-navigation-menu-link><a class="${styles.SubLink}" href="${link.href}">${link.title}</a></ark-navigation-menu-link>`,
            )
            .join('')}
        </ark-navigation-menu-content>
      </ark-navigation-menu-item>`,
    )
    .join('')

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="${styles.Frame}">
  <ark-navigation-menu class="${styles.Root}" gutter="10">
    <ark-navigation-menu-list class="${styles.List}">
      <ark-navigation-menu-item class="${styles.Item}" value="components">
        <ark-navigation-menu-trigger>
          <button class="${styles.Trigger}">
            Components
            <span class="${styles.TriggerIcon}">${icon(ChevronDown)}</span>
          </button>
        </ark-navigation-menu-trigger>
        <ark-navigation-menu-content class="${styles.Content}">
          <ark-navigation-menu class="${styles.SubRoot}" orientation="vertical" value="overlays" disable-pointer-leave-close>
            <ark-navigation-menu-list class="${styles.SubList}">${subItems()}
            </ark-navigation-menu-list>
          </ark-navigation-menu>
        </ark-navigation-menu-content>
      </ark-navigation-menu-item>
      <ark-navigation-menu-item class="${styles.Item}" value="docs">
        <ark-navigation-menu-link><a class="${styles.Link}" href="#docs">Documentation</a></ark-navigation-menu-link>
      </ark-navigation-menu-item>
      <ark-navigation-menu-indicator class="${styles.Indicator}">
        <ark-navigation-menu-arrow class="${styles.Arrow}"></ark-navigation-menu-arrow>
      </ark-navigation-menu-indicator>
    </ark-navigation-menu-list>
    <ark-navigation-menu-viewport-positioner class="${styles.ViewportPositioner}" align="start">
      <ark-navigation-menu-viewport class="${styles.Viewport}"></ark-navigation-menu-viewport>
    </ark-navigation-menu-viewport-positioner>
  </ark-navigation-menu>
  </div>`

  const outer = root.querySelector('ark-navigation-menu')!
  const inner = outer.querySelector('ark-navigation-menu')!

  outer.addEventListener('valuechange', (event) => {
    if (event.detail.value === 'components') inner.setAttribute('value', 'overlays')
  })
  inner.addEventListener('valuechange', (event) => {
    inner.setAttribute('value', event.detail.value)
  })
}
