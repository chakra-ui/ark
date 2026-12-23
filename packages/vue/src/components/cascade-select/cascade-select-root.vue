<script lang="ts">
import type { RootState } from '@zag-js/cascade-select'
import type { HTMLAttributes } from 'vue'
import type { Assign } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { TreeNode as CascadeSelectNode } from '../collection/index.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits, RootProps } from './cascade-select.types.ts'

export interface CascadeSelectRootState extends RootState {}
export interface CascadeSelectRootBaseProps<T extends CascadeSelectNode>
  extends RootProps<T>, RenderStrategyProps, PolymorphicProps {}
export interface CascadeSelectRootProps<T extends CascadeSelectNode>
  extends
    CascadeSelectRootBaseProps<T>,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}

export type CascadeSelectRootComponentProps<T extends CascadeSelectNode = CascadeSelectNode, P = {}> = Assign<
  CascadeSelectRootProps<T>,
  P
>

export type CascadeSelectRootComponent<P = {}> = <T extends CascadeSelectNode>(
  props: CascadeSelectRootComponentProps<T, P>,
) => any

export type { RootEmits as CascadeSelectRootEmits } from './cascade-select.types.ts'
</script>

<script setup lang="ts" generic="T extends CascadeSelectNode">
import { computed } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { useCascadeSelect } from './use-cascade-select.ts'
import { CascadeSelectProvider } from './use-cascade-select-context.ts'

const props = withDefaults(defineProps<CascadeSelectRootProps<T>>(), {
  allowParentSelection: undefined,
  closeOnSelect: undefined,
  defaultOpen: undefined,
  disabled: undefined,
  dismissable: undefined,
  finalFocusEl: undefined,
  initialFocusEl: undefined,
  invalid: undefined,
  loopFocus: undefined,
  multiple: undefined,
  open: undefined,
  readOnly: undefined,
  required: undefined,
} satisfies BooleanDefaults<RootProps<T>> & Pick<RootProps<T>, 'finalFocusEl' | 'initialFocusEl'>)

defineSlots<PolymorphicSlots<CascadeSelectRootState>>()

const emits = defineEmits<RootEmits>()

const cascadeSelect = useCascadeSelect<T>(props, emits)

const presence = usePresence(
  computed(() => ({
    present: cascadeSelect.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

CascadeSelectProvider(cascadeSelect)
PresenceProvider(presence)

RenderStrategyPropsProvider(
  computed(() => ({
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="cascadeSelect.getRootProps()" :state="cascadeSelect.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
