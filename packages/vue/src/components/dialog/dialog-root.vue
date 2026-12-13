<script lang="ts">
import type { BooleanDefaults } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { RootEmits, RootProps } from './dialog.types.ts'

export interface DialogRootBaseProps extends RootProps, RenderStrategyProps {}
export interface DialogRootProps extends DialogRootBaseProps {}
export interface DialogRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { computed, useId } from 'vue'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { useDialog } from './use-dialog.ts'
import { DialogProvider } from './use-dialog-context.ts'

const props = withDefaults(defineProps<DialogRootProps>(), {
  defaultOpen: undefined,
  dismissable: undefined,
  finalFocusEl: undefined,
  initialFocusEl: undefined,
  modal: undefined,
  open: undefined,
} satisfies BooleanDefaults<RootProps> & Pick<RootProps, 'initialFocusEl' | 'finalFocusEl'>)

const emits = defineEmits<DialogRootEmits>()
const id = useId()
const dialog = useDialog(() => ({ ...props, id: props.id ?? id }), emits)
PopupParentProvider(props.id ?? id)

const presence = usePresence(
  computed(() => ({
    present: dialog.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

DialogProvider(dialog)
PresenceProvider(presence)
RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

useForwardExpose()
</script>

<template>
  <slot />
</template>
