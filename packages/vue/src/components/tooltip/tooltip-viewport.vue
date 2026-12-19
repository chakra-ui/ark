<script lang="ts">
import type { ViewportState } from '@zag-js/tooltip'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface TooltipViewportState extends ViewportState {}
export interface TooltipViewportBaseProps extends PolymorphicProps {}
export interface TooltipViewportProps
  extends
    TooltipViewportBaseProps,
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
import { useTooltipContext } from './use-tooltip-context.ts'

defineProps<TooltipViewportProps>()

defineSlots<PolymorphicSlots<TooltipViewportState>>()

const tooltip = useTooltipContext()
const presence = usePresenceContext()

const mergedProps = computed(() => mergeProps(tooltip.value.getViewportProps(), presence.value.presenceProps))

useForwardExpose()
</script>

<template>
  <ark.div v-if="!presence.unmounted" v-bind="mergedProps" :as-child="asChild" :state="tooltip.getViewportState()">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
