<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AutocompleteItemTextBaseProps extends PolymorphicProps {}
export interface AutocompleteItemTextProps
  extends
    AutocompleteItemTextBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useAutocompleteItemPropsContext } from './use-autocomplete-item-props-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<AutocompleteItemTextProps>()
const autocomplete = useAutocompleteContext()
const itemProps = useAutocompleteItemPropsContext()
useForwardExpose()
</script>

<template>
  <ark.span v-bind="autocomplete.getItemTextProps(itemProps)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.span>
</template>
