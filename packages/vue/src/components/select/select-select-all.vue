<script lang="ts">
import type { SelectAllState } from '@zag-js/select'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface SelectSelectAllState extends SelectAllState {}
export interface SelectSelectAllBaseProps extends PolymorphicProps {}
export interface SelectSelectAllProps
  extends
    SelectSelectAllBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ark } from '../factory.ts'
import { useSelectContext } from './use-select-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<SelectSelectAllProps>()
defineSlots<PolymorphicSlots<SelectSelectAllState>>()
const select = useSelectContext()
const selectAllState = computed(() => select.value.getSelectAllState())

useForwardExpose()
</script>

<template>
  <ark.div v-bind="select.getSelectAllProps()" :state="selectAllState" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
