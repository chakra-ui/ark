<script lang="ts">
import type { ViewportState } from '@zag-js/popover'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface PopoverViewportState extends ViewportState {}
export interface PopoverViewportBaseProps extends PolymorphicProps {}
export interface PopoverViewportProps
  extends
    PopoverViewportBaseProps,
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
import { usePopoverContext } from './use-popover-context.ts'

defineProps<PopoverViewportProps>()

defineSlots<PolymorphicSlots<PopoverViewportState>>()

const popover = usePopoverContext()
const presence = usePresenceContext()

const mergedProps = computed(() => mergeProps(popover.value.getViewportProps(), presence.value.presenceProps))

useForwardExpose()
</script>

<template>
  <ark.div v-if="!presence.unmounted" v-bind="mergedProps" :as-child="asChild" :state="popover.getViewportState()">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
