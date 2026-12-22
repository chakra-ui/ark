<script lang="ts">
import type { SelectAllState } from '@zag-js/combobox'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface ComboboxSelectAllState extends SelectAllState {}
export interface ComboboxSelectAllBaseProps extends PolymorphicProps {}
export interface ComboboxSelectAllProps
  extends
    ComboboxSelectAllBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ark } from '../factory.ts'
import { useComboboxContext } from './use-combobox-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ComboboxSelectAllProps>()
defineSlots<PolymorphicSlots<ComboboxSelectAllState>>()
const combobox = useComboboxContext()
const selectAllState = computed(() => combobox.value.getSelectAllState())

useForwardExpose()
</script>

<template>
  <ark.div v-bind="combobox.getSelectAllProps()" :state="selectAllState" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
