<script lang="ts">
import type { RootState } from '@zag-js/autocomplete'
import type { HTMLAttributes, UnwrapRef } from 'vue'
import type { Assign } from '../../types.ts'
import type { RenderStrategyProps } from '../../utils/use-render-strategy.ts'
import type { CollectionItem } from '../collection/index.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { UseAutocompleteReturn } from './use-autocomplete.ts'
import type { RootEmits as PresenceEmits } from '../presence/presence.types.ts'

interface RootProviderProps<T extends CollectionItem> {
  value: UnwrapRef<UseAutocompleteReturn<T>>
}

export interface AutocompleteRootProviderState extends RootState {}
export interface AutocompleteRootProviderBaseProps<T extends CollectionItem>
  extends RootProviderProps<T>, RenderStrategyProps, PolymorphicProps {}
export interface AutocompleteRootProviderProps<T extends CollectionItem>
  extends
    AutocompleteRootProviderBaseProps<T>,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}

export type AutocompleteRootProviderComponent<P = {}> = <T extends CollectionItem>(
  props: Assign<AutocompleteRootProviderProps<T>, P>,
) => any

export interface AutocompleteRootProviderEmits extends PresenceEmits {}
</script>

<script setup lang="ts" generic="T extends CollectionItem">
import { computed } from 'vue'
import { RenderStrategyPropsProvider } from '../../utils/use-render-strategy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { AutocompleteProvider } from './use-autocomplete-context.ts'

const props = defineProps<AutocompleteRootProviderProps<T>>()

defineSlots<PolymorphicSlots<AutocompleteRootProviderState>>()
const emits = defineEmits<AutocompleteRootProviderEmits>()

const autocomplete = computed(() => props.value)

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
