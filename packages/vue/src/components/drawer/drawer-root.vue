<script lang="ts">
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { RootEmits, RootProps } from './drawer.types.ts'

export interface DrawerRootBaseProps extends RootProps, RenderStrategyProps {}
export interface DrawerRootProps extends DrawerRootBaseProps {}
export interface DrawerRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { useDrawer } from './use-drawer.ts'
import { DrawerProvider } from './use-drawer-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import type { BooleanDefaults } from '../../types.ts'
import { computed, useId } from 'vue'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'

const props = withDefaults(defineProps<DrawerRootProps>(), {
  defaultOpen: undefined,
  dismissable: undefined,
  finalFocusEl: undefined,
  initialFocusEl: undefined,
  modal: undefined,
  open: undefined,
  snapToSequentialPoints: undefined,
  preventDragOnScroll: undefined,
} satisfies BooleanDefaults<RootProps> & Pick<RootProps, 'initialFocusEl' | 'finalFocusEl'>)

const emits = defineEmits<DrawerRootEmits>()
const id = useId()
const drawer = useDrawer(() => ({ ...props, id: props.id ?? id }), emits)
PopupParentProvider(props.id ?? id)

const presence = usePresence(
  computed(() => ({
    present: drawer.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

DrawerProvider(drawer)
PresenceProvider(presence)
RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

useForwardExpose()
</script>

<template>
  <slot />
</template>
