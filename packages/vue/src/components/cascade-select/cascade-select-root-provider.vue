<script lang="ts">
import type { RootState } from '@zag-js/cascade-select'
import type { HTMLAttributes, UnwrapRef } from 'vue'
import type { Assign } from '../../types.ts'
import type { TreeNode } from '../collection/index.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits as PresenceEmits } from '../presence/presence.types.ts'
import type { UseCascadeSelectReturn } from './use-cascade-select.ts'

interface RootProviderProps<T extends TreeNode> {
  value: UnwrapRef<UseCascadeSelectReturn<T>>
}

export interface CascadeSelectRootProviderState extends RootState {}

export interface CascadeSelectRootProviderBaseProps<T extends TreeNode>
  extends RootProviderProps<T>, RenderStrategyProps, PolymorphicProps {}
export interface CascadeSelectRootProviderProps<T extends TreeNode>
  extends
    CascadeSelectRootProviderBaseProps<T>,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}

export type CascadeSelectRootProviderComponent<P = {}> = <T extends TreeNode>(
  props: Assign<CascadeSelectRootProviderProps<T>, P>,
) => any

export interface CascadeSelectRootProviderEmits extends PresenceEmits {}
</script>

<script setup lang="ts" generic="T extends TreeNode">
import { computed } from 'vue'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { CascadeSelectProvider } from './use-cascade-select-context.ts'

const props = defineProps<CascadeSelectRootProviderProps<T>>()
defineSlots<PolymorphicSlots<CascadeSelectRootProviderState>>()
const emits = defineEmits<CascadeSelectRootProviderEmits>()

const cascadeSelect = computed(() => props.value)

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
RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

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
