<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface CascadeSelectItemTextBaseProps extends PolymorphicProps {}
export interface CascadeSelectItemTextProps
  extends
    CascadeSelectItemTextBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useCascadeSelectItemPropsContext } from './use-cascade-select-item-props-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<CascadeSelectItemTextProps>()

const cascadeSelect = useCascadeSelectContext()
const itemProps = useCascadeSelectItemPropsContext()

useForwardExpose()
</script>

<template>
  <ark.span v-bind="cascadeSelect.getItemTextProps(itemProps)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.span>
</template>
