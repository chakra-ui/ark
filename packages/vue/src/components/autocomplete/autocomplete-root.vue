<script lang="ts">
import type { RootState } from '@zag-js/autocomplete'
import type { HTMLAttributes } from 'vue'
import type { Assign, BooleanDefaults } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { CollectionItem } from '../collection/index.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits, RootProps } from './autocomplete.types.ts'

export interface AutocompleteRootState extends RootState {}
export interface AutocompleteRootBaseProps<T extends CollectionItem>
  extends RootProps<T>, RenderStrategyProps, PolymorphicProps {}

export interface AutocompleteRootProps<T extends CollectionItem>
  extends
    AutocompleteRootBaseProps<T>,
    /**
     * @vue-ignore
     */
    Omit<HTMLAttributes, 'onSelect'> {}

export type AutocompleteRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
  AutocompleteRootProps<T>,
  P
>

export type AutocompleteRootComponent<P = {}> = <T extends CollectionItem>(
  props: AutocompleteRootComponentProps<T, P>,
) => any

export type { RootEmits as AutocompleteRootEmits } from './autocomplete.types.ts'
</script>

<script setup lang="ts" generic="T extends CollectionItem">
import { computed } from 'vue'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { useAutocomplete } from './use-autocomplete.ts'
import { AutocompleteProvider } from './use-autocomplete-context.ts'

const props = withDefaults(defineProps<AutocompleteRootProps<T>>(), {
  autoFocus: undefined,
  autoHighlight: undefined,
  defaultOpen: undefined,
  disabled: undefined,
  dismissable: undefined,
  highlightOnHover: undefined,
  invalid: undefined,
  loading: undefined,
  loopFocus: undefined,
  open: undefined,
  openOnChange: undefined,
  openOnClick: undefined,
  openOnKeyPress: undefined,
  readOnly: undefined,
  required: undefined,
  submitOnSelect: undefined,
} satisfies BooleanDefaults<RootProps<T>>)

defineSlots<PolymorphicSlots<AutocompleteRootState>>()

const emits = defineEmits<RootEmits<T>>()

const autocomplete = useAutocomplete(props, emits)

const presence = usePresence(
  computed(() => ({
    present: autocomplete.value.open,
    lazyMount: props.lazyMount,
    unmountOnExit: props.unmountOnExit,
  })),
  emits,
)

AutocompleteProvider(autocomplete)
PresenceProvider(presence)
RenderStrategyPropsProvider(computed(() => ({ lazyMount: props.lazyMount, unmountOnExit: props.unmountOnExit })))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="autocomplete.getRootProps()" :state="autocomplete.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
