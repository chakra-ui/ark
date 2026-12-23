<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface CascadeSelectControlBaseProps extends PolymorphicProps {}
export interface CascadeSelectControlProps
  extends
    CascadeSelectControlBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<CascadeSelectControlProps>()
const cascadeSelect = useCascadeSelectContext()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="cascadeSelect.getControlProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
