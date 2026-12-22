import { Pagination } from '@ark-ui/solid/pagination'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-solid'
import { For, createSignal, onSettled } from 'solid-js'
import styles from 'styles/pagination.module.css'

const orders = Array.from({ length: 47 }, (_, index) => ({
  id: `#${10480 - index}`,
  date: new Date(2026, 11, 20 - index).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  total: `$${((index * 37) % 180) + 12}.00`,
}))

const PAGE_SIZE = 10

const readPage = () => Number(new URLSearchParams(window.location.search).get('page')) || 1

export const UrlState = () => {
  const [page, setPage] = createSignal(readPage())

  onSettled(() => {
    const onPopState = () => setPage(readPage())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  })

  const changePage = (next: number) => {
    const url = new URL(window.location.href)
    url.searchParams.set('page', String(next))
    window.history.pushState(null, '', url)
    setPage(next)
  }

  const visible = () => orders.slice((page() - 1) * PAGE_SIZE, page() * PAGE_SIZE)

  return (
    <div class="stack">
      <table class={styles.Table}>
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <For each={visible()}>
            {(order) => (
              <tr>
                <td>{order.id}</td>
                <td>{order.date}</td>
                <td>{order.total}</td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
      <Pagination.Root
        count={orders.length}
        pageSize={PAGE_SIZE}
        page={page()}
        onPageChange={(details) => changePage(details.page)}
        class={styles.Root}
      >
        <div class={styles.Controls}>
          <Pagination.PrevTrigger class={styles.Trigger}>
            <ChevronLeftIcon />
          </Pagination.PrevTrigger>
          <Pagination.Context>
            {(pagination) => (
              <For each={pagination().pages}>
                {(item, index) =>
                  item.type === 'page' ? (
                    <Pagination.Item {...item} class={styles.Item}>
                      {item.value}
                    </Pagination.Item>
                  ) : (
                    <Pagination.Ellipsis index={index()} class={styles.Ellipsis}>
                      &#8230;
                    </Pagination.Ellipsis>
                  )
                }
              </For>
            )}
          </Pagination.Context>
          <Pagination.NextTrigger class={styles.Trigger}>
            <ChevronRightIcon />
          </Pagination.NextTrigger>
        </div>
      </Pagination.Root>
      <span class={styles.Url}>?page={page()}</span>
    </div>
  )
}
