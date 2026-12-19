<script lang="ts">
import type { ItemGroupProps } from '@zag-js/autocomplete'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AutocompleteItemGroupBaseProps extends Partial<ItemGroupProps>, PolymorphicProps {}
export interface AutocompleteItemGroupProps
  extends
    AutocompleteItemGroupBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { AutocompleteItemGroupPropsProvider } from './use-autocomplete-item-group-props-context.ts'
import { useId } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = defineProps<AutocompleteItemGroupProps>()
const autocomplete = useAutocompleteContext()

const uid = useId()
const id = props.id ?? uid

AutocompleteItemGroupPropsProvider({ id })
useForwardExpose()
</script>

<template>
  <ark.div v-bind="autocomplete.getItemGroupProps({ id })" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
