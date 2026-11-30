import { createElement, ChevronDown } from 'lucide'

import '@ark-ui/web/navigation-menu'

import styles from 'styles/navigation-menu.module.css'

const icon = (node: typeof ChevronDown) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const contentLink = (href: string, label: string) => /* html */ `
  <ark-navigation-menu-link><a class="${styles.ContentLink}" href="${href}">${label}</a></ark-navigation-menu-link>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-navigation-menu class="${styles.Root}">
    <ark-navigation-menu-list class="${styles.List}">
      <ark-navigation-menu-item class="${styles.Item}" value="home">
        <ark-navigation-menu-link current><a class="${styles.Link}" href="#home">Home</a></ark-navigation-menu-link>
      </ark-navigation-menu-item>
      <ark-navigation-menu-item class="${styles.Item}" value="products">
        <ark-navigation-menu-trigger>
          <button class="${styles.Trigger}">
            Products
            <span class="${styles.TriggerIcon}">${icon(ChevronDown)}</span>
          </button>
        </ark-navigation-menu-trigger>
        <ark-navigation-menu-content class="${styles.Content}">
          ${contentLink('#analytics', 'Analytics')}
          ${contentLink('#commerce', 'Commerce')}
          ${contentLink('#payments', 'Payments')}
        </ark-navigation-menu-content>
      </ark-navigation-menu-item>
      <ark-navigation-menu-item class="${styles.Item}" value="about">
        <ark-navigation-menu-link><a class="${styles.Link}" href="#about">About</a></ark-navigation-menu-link>
      </ark-navigation-menu-item>
    </ark-navigation-menu-list>
  </ark-navigation-menu>`
}
