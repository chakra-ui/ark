<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface InfiniteScrollSentinelBaseProps extends PolymorphicProps {}
export interface InfiniteScrollSentinelProps
  extends
    InfiniteScrollSentinelBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

defineProps<InfiniteScrollSentinelProps>()
const infiniteScroll = useInfiniteScrollContext()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="infiniteScroll.getSentinelProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
