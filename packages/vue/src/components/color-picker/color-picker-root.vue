<script lang="ts">
import type { RootState } from '@zag-js/color-picker'
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits, RootProps } from './color-picker.types.ts'

export interface ColorPickerRootState extends RootState {}
export interface ColorPickerRootBaseProps extends RootProps, RenderStrategyProps, PolymorphicProps {}
export interface ColorPickerRootProps
  extends
    ColorPickerRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
export interface ColorPickerRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { computed, useId } from 'vue'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { useColorPicker } from './use-color-picker.ts'
import { ColorPickerProvider } from './use-color-picker-context.ts'

const props = withDefaults(defineProps<ColorPickerRootProps>(), {
  closeOnSelect: undefined,
  defaultOpen: undefined,
  disabled: undefined,
  dismissable: undefined,
  invalid: undefined,
  open: undefined,
  readOnly: undefined,
  required: undefined,
  inline: undefined,
  initialFocusEl: undefined,
  finalFocusEl: undefined,
} satisfies BooleanDefaults<RootProps> & Pick<RootProps, 'finalFocusEl' | 'initialFocusEl'>)

defineSlots<PolymorphicSlots<ColorPickerRootState>>()

const emits = defineEmits<ColorPickerRootEmits>()

const id = useId()
const colorPicker = useColorPicker(() => ({ ...props, id: props.id ?? id }), emits)
PopupParentProvider(props.id ?? id)

const presence = usePresence(
  computed(() => ({
    present: colorPicker.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

ColorPickerProvider(colorPicker)
PresenceProvider(presence)

RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="colorPicker.getRootProps()" :state="colorPicker.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
