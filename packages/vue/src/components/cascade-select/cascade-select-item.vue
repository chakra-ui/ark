<script lang="ts">
import type { ItemProps, ItemState } from '@zag-js/cascade-select'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface CascadeSelectItemState extends ItemState {}
export interface CascadeSelectItemBaseProps extends ItemProps, PolymorphicProps {}
export interface CascadeSelectItemProps
  extends
    CascadeSelectItemBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { CascadeSelectItemProvider } from './use-cascade-select-item-context.ts'
import { CascadeSelectItemPropsProvider } from './use-cascade-select-item-props-context.ts'

const props = defineProps<CascadeSelectItemProps>()
defineSlots<PolymorphicSlots<CascadeSelectItemState>>()
const cascadeSelect = useCascadeSelectContext()
const itemState = computed(() => cascadeSelect.value.getItemState(props))

CascadeSelectItemPropsProvider(props)
CascadeSelectItemProvider(itemState)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="cascadeSelect.getItemProps(props)" :state="itemState" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
