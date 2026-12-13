<script lang="ts">
import type { RootState } from '@zag-js/date-picker'
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits, RootProps } from './date-picker.types.ts'

export interface DatePickerRootState extends RootState {}
export interface DatePickerRootBaseProps extends RootProps, RenderStrategyProps, PolymorphicProps {}
export interface DatePickerRootProps
  extends
    DatePickerRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
export interface DatePickerRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { computed, useId } from 'vue'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { useDatePicker } from './use-date-picker.ts'
import { DatePickerProvider } from './use-date-picker-context.ts'

const props = withDefaults(defineProps<DatePickerRootProps>(), {
  allowOutsideDaySelection: undefined,
  allowUnavailableInRange: undefined,
  closeOnSelect: undefined,
  defaultOpen: undefined,
  disabled: undefined,
  fixedWeeks: undefined,
  inline: undefined,
  invalid: undefined,
  open: undefined,
  openOnClick: undefined,
  readOnly: undefined,
  required: undefined,
  showWeekNumbers: undefined,
  initialFocusEl: undefined,
  finalFocusEl: undefined,
} satisfies BooleanDefaults<RootProps> & Pick<RootProps, 'finalFocusEl' | 'initialFocusEl'>)

defineSlots<PolymorphicSlots<DatePickerRootState>>()

const emits = defineEmits<DatePickerRootEmits>()

const id = useId()
const datePicker = useDatePicker(() => ({ ...props, id: props.id ?? id }), emits)
PopupParentProvider(props.id ?? id)

const presence = usePresence(
  computed(() => ({
    present: datePicker.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

DatePickerProvider(datePicker)
PresenceProvider(presence)
RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="datePicker.getRootProps()" :state="datePicker.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
