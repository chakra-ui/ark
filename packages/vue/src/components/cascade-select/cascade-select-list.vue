<script lang="ts">
import type { ItemProps } from '@zag-js/cascade-select'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface CascadeSelectListBaseProps extends ItemProps, PolymorphicProps {}
export interface CascadeSelectListProps
  extends
    CascadeSelectListBaseProps,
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

const props = defineProps<CascadeSelectListProps>()
const cascadeSelect = useCascadeSelectContext()
const itemProps = computed(() => ({ item: props.item, indexPath: props.indexPath, value: props.value }))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="cascadeSelect.getListProps(itemProps)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
