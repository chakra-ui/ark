<script lang="ts">
import type { ItemProps, ItemState } from '@zag-js/toolbar'
import type { InputHTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface ToolbarInputState extends ItemState {}
export interface ToolbarInputBaseProps extends ItemProps, PolymorphicProps {}
export interface ToolbarInputProps
  extends
    ToolbarInputBaseProps,
    /**
     * @vue-ignore
     */
    Omit<InputHTMLAttributes, 'disabled' | 'value'> {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<ToolbarInputBaseProps>(), {
  disabled: undefined,
  focusableWhenDisabled: undefined,
} satisfies BooleanDefaults<ItemProps>)

defineSlots<PolymorphicSlots<ToolbarInputState>>()
const toolbar = useToolbarContext()

useForwardExpose()
</script>

<template>
  <ark.input v-bind="toolbar.getInputProps(props)" :state="toolbar.getItemState(props)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.input>
</template>
