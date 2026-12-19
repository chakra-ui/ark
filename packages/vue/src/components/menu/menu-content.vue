<script lang="ts">
import type { ContentProps, ContentState } from '@zag-js/menu'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface MenuContentState extends ContentState {}
export interface MenuContentBaseProps extends ContentProps, PolymorphicProps {}
export interface MenuContentProps
  extends
    MenuContentBaseProps,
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
import { MenuContentValueProvider } from './use-menu-content-value-context.ts'
import { useMenuContext } from './use-menu-context.ts'

const props = defineProps<MenuContentProps>()

defineSlots<PolymorphicSlots<MenuContentState>>()

const menu = useMenuContext()
const rootPresence = usePresenceContext()
const renderStrategyProps = useRenderStrategyProps(computed(() => ({})))

const contentProps = computed<ContentProps>(() => ({ value: props.value }))

const valuePresence = usePresence(
  computed(() => ({
    present: props.value !== undefined && menu.value.getContentState(contentProps.value).open,
    lazyMount: renderStrategyProps.value.lazyMount,
    unmountOnExit: renderStrategyProps.value.unmountOnExit,
  })),
)

const presence = computed(() => (props.value === undefined ? rootPresence.value : valuePresence.value))

const mergedProps = computed(() =>
  mergeProps(menu.value.getContentProps(contentProps.value), presence.value.presenceProps),
)

MenuContentValueProvider(computed(() => props.value))

useForwardExpose()
</script>

<template>
  <ark.div
    v-if="!presence.unmounted"
    v-bind="mergedProps"
    :as-child="asChild"
    :state="menu.getContentState(contentProps)"
  >
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
