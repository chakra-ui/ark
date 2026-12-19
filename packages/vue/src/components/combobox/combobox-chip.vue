<script lang="ts">
import type { ChipProps, ChipState } from '@zag-js/combobox'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface ComboboxChipState extends ChipState {}
export interface ComboboxChipBaseProps extends ChipProps, PolymorphicProps {}
export interface ComboboxChipProps
  extends
    ComboboxChipBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { ComboboxChipPropsProvider } from './use-combobox-chip-props-context.ts'
import { useComboboxContext } from './use-combobox-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = defineProps<ComboboxChipProps>()

defineSlots<PolymorphicSlots<ComboboxChipState>>()
const combobox = useComboboxContext()
ComboboxChipPropsProvider(props)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="combobox.getChipProps(props)" :state="combobox.getChipState(props)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
