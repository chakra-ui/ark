<script lang="ts">
import type { RootState } from '@zag-js/combobox'
import type { HTMLAttributes } from 'vue'
import type { Assign, BooleanDefaults } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { CollectionItem } from '../collection/index.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits, RootProps } from './combobox.types.ts'

export interface ComboboxRootState extends RootState {}
export interface ComboboxRootBaseProps<T extends CollectionItem>
  extends RootProps<T>, RenderStrategyProps, PolymorphicProps {}

export interface ComboboxRootProps<T extends CollectionItem>
  extends
    ComboboxRootBaseProps<T>,
    /**
     * @vue-ignore
     */
    Omit<HTMLAttributes, 'onSelect'> {}

export type ComboboxRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
  ComboboxRootProps<T>,
  P
>

export type ComboboxRootComponent<P = {}> = <T extends CollectionItem>(props: ComboboxRootComponentProps<T, P>) => any

export type { RootEmits as ComboboxRootEmits } from './combobox.types.ts'
</script>

<script setup lang="ts" generic="T extends CollectionItem">
import { computed } from 'vue'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { useCombobox } from './use-combobox.ts'
import { ComboboxProvider } from './use-combobox-context.ts'

const props = withDefaults(defineProps<ComboboxRootProps<T>>(), {
  allowCustomValue: undefined,
  autoFocus: undefined,
  autoHighlight: undefined,
  closeOnSelect: undefined,
  defaultOpen: undefined,
  disabled: undefined,
  dismissable: undefined,
  highlightOnHover: undefined,
  inline: undefined,
  loading: undefined,
  invalid: undefined,
  loopFocus: undefined,
  modal: undefined,
  multiple: undefined,
  open: undefined,
  openOnChange: undefined,
  openOnClick: undefined,
  openOnKeyPress: undefined,
  readOnly: undefined,
  required: undefined,
} satisfies BooleanDefaults<RootProps<T>>)

defineSlots<PolymorphicSlots<ComboboxRootState>>()

const emits = defineEmits<RootEmits<T>>()

const combobox = useCombobox(props, emits)

const presence = usePresence(
  computed(() => ({
    present: combobox.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

ComboboxProvider(combobox)
PresenceProvider(presence)
RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="combobox.getRootProps()" :state="combobox.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
