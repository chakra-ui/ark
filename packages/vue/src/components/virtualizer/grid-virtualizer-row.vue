<script lang="ts">
import type { VirtualRow } from '@zag-js/virtualizer'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface GridVirtualizerRowBaseProps extends PolymorphicProps {
  /**
   * The virtual row to render.
   */
  row: VirtualRow
}
export interface GridVirtualizerRowProps
  extends
    GridVirtualizerRowBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useGridVirtualizerContext } from './use-grid-virtualizer-context.ts'
import { GridVirtualizerRowProvider } from './use-grid-virtualizer-row-context.ts'

const props = defineProps<GridVirtualizerRowProps>()
const virtualizer = useGridVirtualizerContext()

GridVirtualizerRowProvider(computed(() => props.row))

useForwardExpose()

const rowProps = computed(() => virtualizer.value.getRowProps(props.row))
</script>

<template>
  <ark.div v-bind="rowProps" :as-child="asChild">
    <slot />
  </ark.div>
</template>
