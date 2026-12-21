<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps } from '../factory.ts'
import type { RootProps } from './toolbar.types.ts'

export interface ToolbarRootBaseProps extends RootProps, PolymorphicProps {}
export interface ToolbarRootProps
  extends
    ToolbarRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useToolbar } from './use-toolbar.ts'
import { ToolbarProvider } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<ToolbarRootProps>(), {
  disabled: undefined,
  loopFocus: undefined,
} satisfies BooleanDefaults<RootProps>)

const toolbar = useToolbar(props)
ToolbarProvider(toolbar)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="toolbar.getRootProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
