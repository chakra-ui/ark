<script lang="ts">
import type { RootState } from '@zag-js/toast'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface ToastRootState extends RootState {}
export interface ToastRootBaseProps extends PolymorphicProps {}
export interface ToastRootProps
  extends
    ToastRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import ToastGhostAfter from './toast-ghost-after.vue'
import ToastGhostBefore from './toast-ghost-before.vue'
import { useToastContext } from './use-toast-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ToastRootProps>()

defineSlots<PolymorphicSlots<ToastRootState>>()

const toast = useToastContext()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="toast.getRootProps()" :state="toast.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else-if="asChild" #default>
      <slot />
    </template>
    <template v-else #default>
      <ToastGhostBefore />
      <slot />
      <ToastGhostAfter />
    </template>
  </ark.div>
</template>
