<script lang="ts">
import type { UnwrapRef } from 'vue'
import type { UseInfiniteScrollReturn } from './use-infinite-scroll.ts'

interface RootProviderProps {
  value: UnwrapRef<UseInfiniteScrollReturn>
}

export interface InfiniteScrollRootProviderBaseProps extends RootProviderProps {}
export interface InfiniteScrollRootProviderProps extends InfiniteScrollRootProviderBaseProps {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'

const props = defineProps<InfiniteScrollRootProviderProps>()
const infiniteScroll = computed(() => props.value)

InfiniteScrollProvider(infiniteScroll)
</script>

<template>
  <slot />
</template>
