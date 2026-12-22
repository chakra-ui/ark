<script setup lang="ts">
import { Pagination } from '@ark-ui/vue/pagination'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import styles from 'styles/pagination.module.css'

const orders = Array.from({ length: 47 }, (_, index) => ({
  id: `#${10480 - index}`,
  date: new Date(2026, 11, 20 - index).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  total: `$${((index * 37) % 180) + 12}.00`,
}))

const PAGE_SIZE = 10

const readPage = () => Number(new URLSearchParams(window.location.search).get('page')) || 1

const page = ref(readPage())
const visible = computed(() => orders.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE))

const onPopState = () => {
  page.value = readPage()
}

onMounted(() => window.addEventListener('popstate', onPopState))
onBeforeUnmount(() => window.removeEventListener('popstate', onPopState))

const changePage = (next: number) => {
  const url = new URL(window.location.href)
  url.searchParams.set('page', String(next))
  window.history.pushState(null, '', url)
  page.value = next
}
</script>

<template>
  <div class="stack">
    <table :class="styles.Table">
      <thead>
        <tr>
          <th>Order</th>
          <th>Date</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in visible" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.date }}</td>
          <td>{{ order.total }}</td>
        </tr>
      </tbody>
    </table>
    <Pagination.Root
      :count="orders.length"
      :page-size="PAGE_SIZE"
      :page="page"
      @page-change="(details) => changePage(details.page)"
      :class="styles.Root"
    >
      <div :class="styles.Controls">
        <Pagination.PrevTrigger :class="styles.Trigger">
          <ChevronLeft />
        </Pagination.PrevTrigger>
        <Pagination.Context v-slot="pagination">
          <template v-for="(item, index) in pagination.pages" :key="index">
            <Pagination.Item v-if="item.type === 'page'" v-bind="item" :class="styles.Item">
              {{ item.value }}
            </Pagination.Item>
            <Pagination.Ellipsis v-else :index="index" :class="styles.Ellipsis">&#8230;</Pagination.Ellipsis>
          </template>
        </Pagination.Context>
        <Pagination.NextTrigger :class="styles.Trigger">
          <ChevronRight />
        </Pagination.NextTrigger>
      </div>
    </Pagination.Root>
    <span :class="styles.Url">?page={{ page }}</span>
  </div>
</template>
