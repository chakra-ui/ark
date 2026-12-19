<script lang="ts">
import type { LabelHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AutocompleteLabelBaseProps extends PolymorphicProps {}
export interface AutocompleteLabelProps
  extends
    AutocompleteLabelBaseProps,
    /**
     * @vue-ignore
     */
    LabelHTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<AutocompleteLabelProps>()
const autocomplete = useAutocompleteContext()

useForwardExpose()
</script>

<template>
  <ark.label v-bind="autocomplete.getLabelProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.label>
</template>
