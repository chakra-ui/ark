<script lang="ts">
import type { BooleanDefaults } from '../../types.ts'
import type { RootProps } from './infinite-scroll.types.ts'

export interface InfiniteScrollRootBaseProps extends RootProps {}
export interface InfiniteScrollRootProps extends InfiniteScrollRootBaseProps {}
</script>

<script setup lang="ts">
import { useInfiniteScroll } from './use-infinite-scroll.ts'
import { InfiniteScrollProvider } from './use-infinite-scroll-context.ts'

const props = withDefaults(defineProps<InfiniteScrollRootProps>(), {
  disabled: undefined,
  hasMore: undefined,
  loading: undefined,
} satisfies BooleanDefaults<RootProps>)

const infiniteScroll = useInfiniteScroll(props)
InfiniteScrollProvider(infiniteScroll)
</script>

<template>
  <slot />
</template>
