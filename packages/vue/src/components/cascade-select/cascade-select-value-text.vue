<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface CascadeSelectValueTextBaseProps extends PolymorphicProps {
  placeholder?: string
}
export interface CascadeSelectValueTextProps
  extends
    CascadeSelectValueTextBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

const props = defineProps<CascadeSelectValueTextProps>()
const cascadeSelect = useCascadeSelectContext()
const slots = defineSlots<PolymorphicSlots>()

useForwardExpose()
</script>

<template>
  <ark.span v-bind="cascadeSelect.getValueTextProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot>{{ slots.default?.() || cascadeSelect.valueAsString || props.placeholder }}</slot>
    </template>
  </ark.span>
</template>
