<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface AutocompleteStatusBaseProps extends PolymorphicProps {}
export interface AutocompleteStatusProps
  extends
    AutocompleteStatusBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { autocompleteAnatomy } from './autocomplete.anatomy.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const parts = autocompleteAnatomy.build()

defineProps<AutocompleteStatusProps>()

useForwardExpose()
</script>

<template>
  <ark.div v-bind="parts.status.attrs('')" role="status" aria-live="polite" aria-atomic="true" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
