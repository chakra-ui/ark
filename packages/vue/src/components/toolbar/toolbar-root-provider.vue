<script lang="ts">
import type { HTMLAttributes, UnwrapRef } from 'vue'
import type { PolymorphicProps } from '../factory.ts'
import type { UseToolbarReturn } from './use-toolbar.ts'

interface RootProviderProps {
  value: UnwrapRef<UseToolbarReturn>
}

export interface ToolbarRootProviderBaseProps extends RootProviderProps, PolymorphicProps {}
export interface ToolbarRootProviderProps
  extends
    ToolbarRootProviderBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ark } from '../factory.ts'
import { ToolbarProvider } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = defineProps<ToolbarRootProviderProps>()
const toolbar = computed(() => props.value)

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
