<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AutocompleteItemGroupLabelBaseProps extends PolymorphicProps {}
export interface AutocompleteItemGroupLabelProps
  extends
    AutocompleteItemGroupLabelBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useAutocompleteItemGroupPropsContext } from './use-autocomplete-item-group-props-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<AutocompleteItemGroupLabelProps>()
const autocomplete = useAutocompleteContext()
const itemGroupProps = useAutocompleteItemGroupPropsContext()
useForwardExpose()
</script>

<template>
  <ark.div v-bind="autocomplete.getItemGroupLabelProps({ htmlFor: itemGroupProps.id })" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
