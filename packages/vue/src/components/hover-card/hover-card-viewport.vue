<script lang="ts">
import type { ViewportState } from '@zag-js/hover-card'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface HoverCardViewportState extends ViewportState {}
export interface HoverCardViewportBaseProps extends PolymorphicProps {}
export interface HoverCardViewportProps
  extends
    HoverCardViewportBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { mergeProps } from '@zag-js/vue'
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { useHoverCardContext } from './use-hover-card-context.ts'

defineProps<HoverCardViewportProps>()

defineSlots<PolymorphicSlots<HoverCardViewportState>>()

const hoverCard = useHoverCardContext()
const presence = usePresenceContext()

const mergedProps = computed(() => mergeProps(hoverCard.value.getViewportProps(), presence.value.presenceProps))

useForwardExpose()
</script>

<template>
  <ark.div v-if="!presence.unmounted" v-bind="mergedProps" :as-child="asChild" :state="hoverCard.getViewportState()">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
