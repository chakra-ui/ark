<script lang="ts">
import type { SlotsType, UnwrapRef } from 'vue'
import type { UseInfiniteScrollContext } from './use-infinite-scroll-context.ts'

export interface InfiniteScrollContextProps extends SlotsType<{
  default: UnwrapRef<UseInfiniteScrollContext>
}> {}
</script>

<script setup lang="ts">
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

const infiniteScroll = useInfiniteScrollContext()

defineSlots<{
  default(infiniteScroll: UnwrapRef<UseInfiniteScrollContext>): unknown
}>()
</script>

<template>
  <slot v-bind="infiniteScroll"></slot>
</template>
