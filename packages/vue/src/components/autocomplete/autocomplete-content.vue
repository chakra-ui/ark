<script lang="ts">
import type { ContentState } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/vue'
import { type HTMLAttributes, computed } from 'vue'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'

export interface AutocompleteContentState extends ContentState {}
export interface AutocompleteContentBaseProps extends PolymorphicProps {}
export interface AutocompleteContentProps
  extends
    AutocompleteContentBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<AutocompleteContentProps>()

defineSlots<PolymorphicSlots<AutocompleteContentState>>()
const autocomplete = useAutocompleteContext()
const presence = usePresenceContext()
const mergedProps = computed(() => mergeProps(autocomplete.value.getContentProps(), presence.value.presenceProps))

useForwardExpose()
</script>

<template>
  <ark.div v-if="!presence.unmounted" v-bind="mergedProps" :as-child="asChild" :state="autocomplete.getContentState()">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
