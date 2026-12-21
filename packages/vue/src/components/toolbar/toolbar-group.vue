<script lang="ts">
import type { GroupProps } from '@zag-js/toolbar'
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps } from '../factory.ts'

export interface ToolbarGroupBaseProps extends GroupProps, PolymorphicProps {}
export interface ToolbarGroupProps
  extends
    ToolbarGroupBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<ToolbarGroupProps>(), {
  disabled: undefined,
} satisfies BooleanDefaults<GroupProps>)
const toolbar = useToolbarContext()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="toolbar.getGroupProps(props)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
