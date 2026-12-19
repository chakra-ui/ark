<script lang="ts">
import type { IndicatorProps } from '@zag-js/infinite-scroll'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface InfiniteScrollIndicatorBaseProps extends IndicatorProps, PolymorphicProps {}
export interface InfiniteScrollIndicatorProps
  extends
    InfiniteScrollIndicatorBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useInfiniteScrollContext } from './use-infinite-scroll-context.ts'

const props = defineProps<InfiniteScrollIndicatorProps>()
const infiniteScroll = useInfiniteScrollContext()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="infiniteScroll.getIndicatorProps({ type: props.type })" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
