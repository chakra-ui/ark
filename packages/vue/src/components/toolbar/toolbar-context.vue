<script lang="ts">
import type { SlotsType, UnwrapRef } from 'vue'
import type { UseToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarContextProps extends SlotsType<{
  default: UnwrapRef<UseToolbarContext>
}> {}
</script>

<script setup lang="ts">
import { useToolbarContext } from './use-toolbar-context.ts'

const toolbar = useToolbarContext()

defineSlots<{
  default(toolbar: UnwrapRef<UseToolbarContext>): unknown
}>()
</script>

<template>
  <slot v-bind="toolbar"></slot>
</template>
