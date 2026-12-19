<script setup lang="ts">
import { useAsyncList } from '@ark-ui/vue/collection'
import { InfiniteScroll } from '@ark-ui/vue/infinite-scroll'
import { ScrollArea } from '@ark-ui/vue/scroll-area'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 20
const TOTAL = 100

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
  })

const list = useAsyncList<string>({
  autoReload: true,
  async load({ cursor }) {
    const page = cursor ? Number(cursor) : 1
    const items = await fetchPage(page)
    return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
  },
})
</script>

<template>
  <InfiniteScroll.Root
    :count="list.items.length"
    :has-more="list.hasMore"
    :loading="list.isLoading"
    @load-more="list.loadMore()"
  >
    <ScrollArea.Root :class="styles.Root">
      <ScrollArea.Viewport :class="styles.Viewport">
        <ScrollArea.Content>
          <ul :class="styles.List">
            <li v-for="item in list.items" :key="item" :class="styles.Item">{{ item }}</li>
          </ul>
          <InfiniteScroll.Sentinel />
          <InfiniteScroll.Indicator type="loading" :class="styles.Indicator">Loading more...</InfiniteScroll.Indicator>
          <InfiniteScroll.Indicator type="complete" :class="styles.Indicator">
            You're all caught up
          </InfiniteScroll.Indicator>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar :class="styles.Scrollbar">
        <ScrollArea.Thumb :class="styles.Thumb" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  </InfiniteScroll.Root>
</template>
