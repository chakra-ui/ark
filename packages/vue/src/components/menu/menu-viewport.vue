<script lang="ts">
import type { ViewportState } from '@zag-js/menu'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface MenuViewportState extends ViewportState {}
export interface MenuViewportBaseProps extends PolymorphicProps {}
export interface MenuViewportProps
  extends
    MenuViewportBaseProps,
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
import { useMenuContext } from './use-menu-context.ts'

defineProps<MenuViewportProps>()

defineSlots<PolymorphicSlots<MenuViewportState>>()

const menu = useMenuContext()
const presence = usePresenceContext()

const mergedProps = computed(() => mergeProps(menu.value.getViewportProps(), presence.value.presenceProps))

useForwardExpose()
</script>

<template>
  <ark.div v-if="!presence.unmounted" v-bind="mergedProps" :as-child="asChild" :state="menu.getViewportState()">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
