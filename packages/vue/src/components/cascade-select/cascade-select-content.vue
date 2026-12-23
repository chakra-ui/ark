<script lang="ts">
import type { ContentState } from '@zag-js/cascade-select'
import { mergeProps } from '@zag-js/vue'
import { type HTMLAttributes, computed } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'

export interface CascadeSelectContentState extends ContentState {}
export interface CascadeSelectContentBaseProps extends PolymorphicProps {}
export interface CascadeSelectContentProps
  extends
    CascadeSelectContentBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<CascadeSelectContentProps>()

defineSlots<PolymorphicSlots<CascadeSelectContentState>>()
const cascadeSelect = useCascadeSelectContext()
const presence = usePresenceContext()
const mergedProps = computed(() => mergeProps(cascadeSelect.value.getContentProps(), presence.value.presenceProps))

useForwardExpose()
</script>

<template>
  <ark.div v-if="!presence.unmounted" v-bind="mergedProps" :as-child="asChild" :state="cascadeSelect.getContentState()">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
