<script setup lang="ts">
import { useAsyncList } from '@ark-ui/vue/collection'
import { InfiniteScroll } from '@ark-ui/vue/infinite-scroll'
import { ScrollArea, useStickToBottom } from '@ark-ui/vue/scroll-area'
import { computed } from 'vue'
import styles from 'styles/infinite-scroll.module.css'

const PAGE_SIZE = 15
const TOTAL = 75

const fetchOlderMessages = (page: number) =>
  new Promise<string[]>((resolve) => {
    const newest = TOTAL - (page - 1) * PAGE_SIZE
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, index) => `Message ${newest - index}`)), 600)
  })

const list = useAsyncList<string>({
  autoReload: true,
  async load({ cursor }) {
    const page = cursor ? Number(cursor) : 1
    const items = await fetchOlderMessages(page)
    return { items, cursor: page * PAGE_SIZE < TOTAL ? String(page + 1) : undefined }
  },
})

const stickToBottom = useStickToBottom()

const messages = computed(() => [...list.value.items].reverse())
</script>

<template>
  <InfiniteScroll.Root
    edge="start"
    :count="list.items.length"
    :has-more="list.hasMore"
    :loading="list.isLoading"
    @load-more="list.loadMore()"
  >
    <ScrollArea.Root :class="styles.Root">
      <ScrollArea.Viewport :ref="stickToBottom.viewportRef" :class="styles.Viewport">
        <ScrollArea.Content :ref="stickToBottom.contentRef">
          <InfiniteScroll.Sentinel />
          <InfiniteScroll.Indicator type="loading" :class="styles.Indicator">
            Loading older messages...
          </InfiniteScroll.Indicator>
          <InfiniteScroll.Indicator type="complete" :class="styles.Indicator">
            Start of the conversation
          </InfiniteScroll.Indicator>
          <ul :class="styles.List">
            <li v-for="message in messages" :key="message" :class="styles.Item">{{ message }}</li>
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar :class="styles.Scrollbar">
        <ScrollArea.Thumb :class="styles.Thumb" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  </InfiniteScroll.Root>
</template>
