<script lang="ts">
import type { ItemProps, ItemState } from '@zag-js/toolbar'
import type { ButtonHTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface ToolbarItemState extends ItemState {}
export interface ToolbarItemBaseProps extends ItemProps, PolymorphicProps {}
export interface ToolbarItemProps
  extends
    ToolbarItemBaseProps,
    /**
     * @vue-ignore
     */
    Omit<ButtonHTMLAttributes, 'disabled' | 'value'> {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<ToolbarItemProps>(), {
  disabled: undefined,
  focusableWhenDisabled: undefined,
} satisfies BooleanDefaults<ItemProps>)

defineSlots<PolymorphicSlots<ToolbarItemState>>()
const toolbar = useToolbarContext()

useForwardExpose()
</script>

<template>
  <ark.button v-bind="toolbar.getItemProps(props)" :state="toolbar.getItemState(props)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.button>
</template>
