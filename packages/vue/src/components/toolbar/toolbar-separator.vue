<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ToolbarSeparatorBaseProps extends PolymorphicProps {}
export interface ToolbarSeparatorProps
  extends
    ToolbarSeparatorBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ToolbarSeparatorProps>()
const toolbar = useToolbarContext()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="toolbar.getSeparatorProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
