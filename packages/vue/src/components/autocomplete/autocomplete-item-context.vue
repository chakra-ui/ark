<script lang="ts">
import type { SlotsType, UnwrapRef } from 'vue'
import type { UseAutocompleteItemContext } from './use-autocomplete-item-context.ts'

export interface AutocompleteItemContextProps extends SlotsType<{
  default: UnwrapRef<UseAutocompleteItemContext>
}> {}
</script>

<script setup lang="ts">
import { useAutocompleteItemContext } from './use-autocomplete-item-context.ts'

const autocomplete = useAutocompleteItemContext()

defineSlots<{
  default(autocomplete: UnwrapRef<UseAutocompleteItemContext>): unknown
}>()
</script>

<template>
  <slot v-bind="autocomplete"></slot>
</template>
