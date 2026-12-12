<script lang="ts">
import type { VirtualItem } from '@zag-js/virtualizer'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface WindowVirtualizerItemBaseProps extends PolymorphicProps {
  /**
   * The virtual item to render.
   */
  item: VirtualItem
}
export interface WindowVirtualizerItemProps
  extends
    WindowVirtualizerItemBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useWindowVirtualizerContext } from './use-window-virtualizer-context.ts'

const props = defineProps<WindowVirtualizerItemProps>()
const virtualizer = useWindowVirtualizerContext()

useForwardExpose()

const itemProps = computed(() => virtualizer.value.getItemProps(props.item))
</script>

<template>
  <ark.div v-bind="itemProps" :as-child="asChild">
    <slot />
  </ark.div>
</template>
