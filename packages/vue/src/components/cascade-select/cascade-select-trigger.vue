<script lang="ts">
import type { TriggerState } from '@zag-js/cascade-select'
import type { ButtonHTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface CascadeSelectTriggerState extends TriggerState {}
export interface CascadeSelectTriggerBaseProps extends PolymorphicProps {}
export interface CascadeSelectTriggerProps
  extends
    CascadeSelectTriggerBaseProps,
    /**
     * @vue-ignore
     */
    ButtonHTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useFieldContext } from '../field/index.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<CascadeSelectTriggerProps>()

defineSlots<PolymorphicSlots<CascadeSelectTriggerState>>()
const cascadeSelect = useCascadeSelectContext()
const field = useFieldContext()

useForwardExpose()
</script>

<template>
  <ark.button
    :aria-describedby="field?.ariaDescribedby"
    v-bind="cascadeSelect.getTriggerProps()"
    :state="cascadeSelect.getTriggerState()"
    :as-child="asChild"
  >
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.button>
</template>
