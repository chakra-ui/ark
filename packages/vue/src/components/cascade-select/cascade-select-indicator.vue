<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface CascadeSelectIndicatorBaseProps extends PolymorphicProps {}
export interface CascadeSelectIndicatorProps
  extends
    CascadeSelectIndicatorBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<CascadeSelectIndicatorProps>()
const cascadeSelect = useCascadeSelectContext()

useForwardExpose()
</script>

<template>
  <ark.span v-bind="cascadeSelect.getIndicatorProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.span>
</template>
