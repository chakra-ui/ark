import { Pagination } from '@ark-ui/react/pagination'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import styles from 'styles/pagination.module.css'

const orders = Array.from({ length: 47 }, (_, index) => ({
  id: `#${10480 - index}`,
  date: new Date(2026, 11, 20 - index).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  total: `$${((index * 37) % 180) + 12}.00`,
}))

const PAGE_SIZE = 10

const readPage = () => Number(new URLSearchParams(window.location.search).get('page')) || 1

export const UrlState = () => {
  const [page, setPage] = useState(readPage)

  useEffect(() => {
    const onPopState = () => setPage(readPage())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const changePage = (next: number) => {
    const url = new URL(window.location.href)
    url.searchParams.set('page', String(next))
    window.history.pushState(null, '', url)
    setPage(next)
  }

  const visible = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="stack">
      <table className={styles.Table}>
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.date}</td>
              <td>{order.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination.Root
        count={orders.length}
        pageSize={PAGE_SIZE}
        page={page}
        onPageChange={(details) => changePage(details.page)}
        className={styles.Root}
      >
        <div className={styles.Controls}>
          <Pagination.PrevTrigger className={styles.Trigger}>
            <ChevronLeftIcon />
          </Pagination.PrevTrigger>
          <Pagination.Context>
            {(pagination) =>
              pagination.pages.map((item, index) =>
                item.type === 'page' ? (
                  <Pagination.Item key={index} {...item} className={styles.Item}>
                    {item.value}
                  </Pagination.Item>
                ) : (
                  <Pagination.Ellipsis key={index} index={index} className={styles.Ellipsis}>
                    &#8230;
                  </Pagination.Ellipsis>
                ),
              )
            }
          </Pagination.Context>
          <Pagination.NextTrigger className={styles.Trigger}>
            <ChevronRightIcon />
          </Pagination.NextTrigger>
        </div>
      </Pagination.Root>
      <span className={styles.Url}>?page={page}</span>
    </div>
  )
}
