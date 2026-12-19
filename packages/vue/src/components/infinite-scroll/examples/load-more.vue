<script setup lang="ts">
import { useAsyncList } from '@ark-ui/vue/collection'
import { InfiniteScroll } from '@ark-ui/vue/infinite-scroll'
import { ScrollArea } from '@ark-ui/vue/scroll-area'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 20
const TOTAL = 80

const fetchPage = (page: number) =>
  new Promise<string[]>((resolve) => {
    const start = (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Item ${start + index + 1}`)), 600)
  })

const autoLoad = ref(false)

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
  <div class="stack">
    <label class="hstack">
      <input v-model="autoLoad" type="checkbox" />
      Load on scroll
    </label>
    <InfiniteScroll.Root
      :disabled="!autoLoad"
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
            <InfiniteScroll.Context v-slot="infiniteScroll">
              <div :class="styles.Footer">
                <button
                  v-if="infiniteScroll.hasMore"
                  type="button"
                  :class="button.Root"
                  :disabled="infiniteScroll.loading"
                  @click="infiniteScroll.loadMore()"
                >
                  {{ infiniteScroll.loading ? 'Loading...' : 'Load more' }}
                </button>
                <template v-else>You're all caught up</template>
              </div>
            </InfiniteScroll.Context>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar :class="styles.Scrollbar">
          <ScrollArea.Thumb :class="styles.Thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </InfiniteScroll.Root>
  </div>
</template>
