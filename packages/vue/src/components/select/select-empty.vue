<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface SelectEmptyBaseProps extends PolymorphicProps {}
export interface SelectEmptyProps
  extends
    SelectEmptyBaseProps,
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

defineProps<SelectEmptyProps>()
const select = useSelectContext()
const isEmpty = computed(() => select.value.collection.size === 0)

useForwardExpose()
</script>

<template>
  <!-- stays mounted so the live region is already known to screen readers
       when the message appears; only the children are conditional -->
  <ark.div v-bind="select.getEmptyProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot v-if="isEmpty" />
    </template>
  </ark.div>
</template>
