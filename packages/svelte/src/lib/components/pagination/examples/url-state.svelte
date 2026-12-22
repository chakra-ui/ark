<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'
  import { ChevronLeft, ChevronRight } from 'lucide-svelte'
  import styles from 'styles/pagination.module.css'

  const orders = Array.from({ length: 47 }, (_, index) => ({
    id: `#${10480 - index}`,
    date: new Date(2026, 11, 20 - index).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    total: `$${((index * 37) % 180) + 12}.00`,
  }))

  const PAGE_SIZE = 10

  const readPage = () => Number(new URLSearchParams(window.location.search).get('page')) || 1

  let page = $state(readPage())
  const visible = $derived(orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE))

  const changePage = (next: number) => {
    const url = new URL(window.location.href)
    url.searchParams.set('page', String(next))
    window.history.pushState(null, '', url)
    page = next
  }
</script>

<svelte:window onpopstate={() => (page = readPage())} />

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
      {#each visible as order (order.id)}
        <tr>
          <td>{order.id}</td>
          <td>{order.date}</td>
          <td>{order.total}</td>
        </tr>
      {/each}
    </tbody>
  </table>
  <Pagination.Root
    count={orders.length}
    pageSize={PAGE_SIZE}
    {page}
    onPageChange={(details) => changePage(details.page)}
    class={styles.Root}
  >
    <div class={styles.Controls}>
      <Pagination.PrevTrigger class={styles.Trigger}>
        <ChevronLeft />
      </Pagination.PrevTrigger>
      <Pagination.Context>
        {#snippet render(pagination)}
          {#each pagination().pages as item, index}
            {#if item.type === 'page'}
              <Pagination.Item {...item} class={styles.Item}>{item.value}</Pagination.Item>
            {:else}
              <Pagination.Ellipsis {index} class={styles.Ellipsis}>&#8230;</Pagination.Ellipsis>
            {/if}
          {/each}
        {/snippet}
      </Pagination.Context>
      <Pagination.NextTrigger class={styles.Trigger}>
        <ChevronRight />
      </Pagination.NextTrigger>
    </div>
  </Pagination.Root>
  <span class={styles.Url}>?page={page}</span>
</div>
