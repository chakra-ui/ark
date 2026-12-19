<script lang="ts">
import type { ItemProps, ItemState } from '@zag-js/autocomplete'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'

export interface AutocompleteItemState extends ItemState {}
export interface AutocompleteItemBaseProps extends ItemProps, PolymorphicProps {}
export interface AutocompleteItemProps
  extends
    AutocompleteItemBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { computed } from 'vue'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { AutocompleteItemProvider } from './use-autocomplete-item-context.ts'
import { AutocompleteItemPropsProvider } from './use-autocomplete-item-props-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<AutocompleteItemProps>(), {
  persistFocus: undefined,
})

defineSlots<PolymorphicSlots<AutocompleteItemState>>()
const autocomplete = useAutocompleteContext()
AutocompleteItemPropsProvider(props)
AutocompleteItemProvider(computed(() => autocomplete.value.getItemState(props)))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="autocomplete.getItemProps(props)" :state="autocomplete.getItemState(props)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
