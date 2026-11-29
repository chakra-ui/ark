import { createElement, ChevronDown } from 'lucide'

import '@ark-ui/web/navigation-menu'

import styles from 'styles/navigation-menu.module.css'

const icon = (node: typeof ChevronDown) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const contentLink = (href: string, label: string) => /* html */ `
  <ark-navigation-menu-link><a class="${styles.ContentLink}" href="${href}">${label}</a></ark-navigation-menu-link>`

const menuItem = (value: string, label: string, links: [string, string][]) => /* html */ `
  <ark-navigation-menu-item class="${styles.Item}" value="${value}">
    <ark-navigation-menu-trigger>
      <button class="${styles.Trigger}">
        ${label}
        <span class="${styles.TriggerIcon}">${icon(ChevronDown)}</span>
      </button>
    </ark-navigation-menu-trigger>
    <ark-navigation-menu-content class="${styles.Content}">
      ${links.map(([href, text]) => contentLink(href, text)).join('')}
    </ark-navigation-menu-content>
  </ark-navigation-menu-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-navigation-menu class="${styles.Root}">
    <ark-navigation-menu-list class="${styles.List}">
      ${menuItem('products', 'Products', [
        ['#analytics', 'Analytics'],
        ['#commerce', 'Commerce'],
        ['#payments', 'Payments'],
      ])}
      ${menuItem('resources', 'Resources', [
        ['#blog', 'Blog'],
        ['#changelog', 'Changelog'],
        ['#support', 'Support'],
      ])}
      <ark-navigation-menu-item class="${styles.Item}" value="docs">
        <ark-navigation-menu-link><a class="${styles.Link}" href="#docs">Documentation</a></ark-navigation-menu-link>
      </ark-navigation-menu-item>
      <ark-navigation-menu-indicator class="${styles.Indicator}"></ark-navigation-menu-indicator>
    </ark-navigation-menu-list>
  </ark-navigation-menu>`
}
