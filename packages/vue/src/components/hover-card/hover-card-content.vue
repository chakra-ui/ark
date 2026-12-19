<script lang="ts">
import type { ContentProps, ContentState } from '@zag-js/hover-card'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface HoverCardContentState extends ContentState {}
export interface HoverCardContentBaseProps extends ContentProps, PolymorphicProps {}
export interface HoverCardContentProps
  extends
    HoverCardContentBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { mergeProps } from '@zag-js/vue'
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { useRenderStrategyProps } from '../../utils/use-render-strategy.ts'
import { ark } from '../factory.ts'
import { usePresence, usePresenceContext } from '../presence/index.ts'
import { useHoverCardContext } from './use-hover-card-context.ts'

const props = defineProps<HoverCardContentProps>()

defineSlots<PolymorphicSlots<HoverCardContentState>>()

const hoverCard = useHoverCardContext()
const rootPresence = usePresenceContext()
const renderStrategyProps = useRenderStrategyProps(computed(() => ({})))

const contentProps = computed<ContentProps>(() => ({ value: props.value }))

const valuePresence = usePresence(
  computed(() => ({
    present: props.value !== undefined && hoverCard.value.getContentState(contentProps.value).open,
    lazyMount: renderStrategyProps.value.lazyMount,
    unmountOnExit: renderStrategyProps.value.unmountOnExit,
  })),
)

const presence = computed(() => (props.value === undefined ? rootPresence.value : valuePresence.value))

const mergedProps = computed(() =>
  mergeProps(hoverCard.value.getContentProps(contentProps.value), presence.value.presenceProps),
)
useForwardExpose()
</script>

<template>
  <ark.div
    v-if="!presence.unmounted"
    v-bind="mergedProps"
    :as-child="asChild"
    :state="hoverCard.getContentState(contentProps)"
  >
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
