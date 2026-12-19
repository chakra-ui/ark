<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AutocompleteSeparatorBaseProps extends PolymorphicProps {}
export interface AutocompleteSeparatorProps
  extends
    AutocompleteSeparatorBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<AutocompleteSeparatorProps>()
const autocomplete = useAutocompleteContext()

useForwardExpose()
</script>

<template>
  <ark.hr v-bind="autocomplete.getSeparatorProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.hr>
</template>
