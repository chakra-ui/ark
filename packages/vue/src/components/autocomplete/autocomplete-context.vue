<script lang="ts">
import type { SlotsType, UnwrapRef } from 'vue'
import type { UseAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteContextProps extends SlotsType<{
  default: UnwrapRef<UseAutocompleteContext>
}> {}
</script>

<script setup lang="ts">
import { useAutocompleteContext } from './use-autocomplete-context.ts'

const autocomplete = useAutocompleteContext()

defineSlots<{
  default(autocomplete: UnwrapRef<UseAutocompleteContext>): unknown
}>()
</script>

<template>
  <slot v-bind="autocomplete"></slot>
</template>
