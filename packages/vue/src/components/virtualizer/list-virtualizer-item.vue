<script lang="ts">
import type { VirtualItem } from '@zag-js/virtualizer'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ListVirtualizerItemBaseProps extends PolymorphicProps {
  /**
   * The virtual item to render.
   */
  item: VirtualItem
}
export interface ListVirtualizerItemProps
  extends
    ListVirtualizerItemBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useListVirtualizerContext } from './use-list-virtualizer-context.ts'

const props = defineProps<ListVirtualizerItemProps>()
const virtualizer = useListVirtualizerContext()

useForwardExpose()

const itemProps = computed(() => virtualizer.value.getItemProps(props.item))
</script>

<template>
  <ark.div v-bind="itemProps" :as-child="asChild">
    <slot />
  </ark.div>
</template>
