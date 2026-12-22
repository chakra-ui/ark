<script lang="ts">
import type { SelectAllState } from '@zag-js/listbox'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface ListboxSelectAllState extends SelectAllState {}
export interface ListboxSelectAllBaseProps extends PolymorphicProps {}
export interface ListboxSelectAllProps
  extends
    ListboxSelectAllBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ark } from '../factory.ts'
import { useListboxContext } from './use-listbox-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ListboxSelectAllProps>()
defineSlots<PolymorphicSlots<ListboxSelectAllState>>()
const listbox = useListboxContext()
const selectAllState = computed(() => listbox.value.getSelectAllState())

useForwardExpose()
</script>

<template>
  <ark.div v-bind="listbox.getSelectAllProps()" :state="selectAllState" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
