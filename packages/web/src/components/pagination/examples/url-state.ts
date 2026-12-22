import { createElement, ChevronLeft, ChevronRight } from 'lucide'

import '@ark-ui/web/pagination'

import styles from 'styles/pagination.module.css'

const orders = Array.from({ length: 47 }, (_, index) => ({
  id: `#${10480 - index}`,
  date: new Date(2026, 11, 20 - index).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  total: `$${((index * 37) % 180) + 12}.00`,
}))

const PAGE_SIZE = 10

const readPage = () => Number(new URLSearchParams(window.location.search).get('page')) || 1

const icon = (node: typeof ChevronLeft) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <table class="${styles.Table}">
      <thead><tr><th>Order</th><th>Date</th><th>Total</th></tr></thead>
      <tbody></tbody>
    </table>
    <ark-pagination class="${styles.Root}" count="${orders.length}" page-size="${PAGE_SIZE}">
      <div class="${styles.Controls}">
        <ark-pagination-previous-trigger><button class="${styles.Trigger}">${icon(ChevronLeft)}</button></ark-pagination-previous-trigger>
        <template>
          <ark-pagination-item><button class="${styles.Item}"></button></ark-pagination-item>
          <ark-pagination-ellipsis class="${styles.Ellipsis}">&#8230;</ark-pagination-ellipsis>
        </template>
        <ark-pagination-next-trigger><button class="${styles.Trigger}">${icon(ChevronRight)}</button></ark-pagination-next-trigger>
      </div>
    </ark-pagination>
    <span class="${styles.Url}"></span>
  </div>`

  const pagination = root.querySelector('ark-pagination')!
  const body = root.querySelector('tbody')!
  const url = root.querySelector<HTMLElement>(`.${styles.Url}`)!

  const show = (page: number) => {
    pagination.setAttribute('page', String(page))
    url.textContent = `?page=${page}`
    body.innerHTML = orders
      .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
      .map((order) => `<tr><td>${order.id}</td><td>${order.date}</td><td>${order.total}</td></tr>`)
      .join('')
  }

  show(readPage())

  pagination.addEventListener('pagechange', (event) => {
    const next = new URL(window.location.href)
    next.searchParams.set('page', String(event.detail.page))
    window.history.pushState(null, '', next)
    show(event.detail.page)
  })

  window.addEventListener('popstate', () => show(readPage()))
}
