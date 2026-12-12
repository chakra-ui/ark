<script lang="ts">
import type { InputHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ComboboxHiddenInputBaseProps extends PolymorphicProps {}
export interface ComboboxHiddenInputProps
  extends
    ComboboxHiddenInputBaseProps,
    /**
     * @vue-ignore
     */
    InputHTMLAttributes {}
</script>

<script setup lang="ts">
import { mergeProps } from '@zag-js/vue'
import { useAttrs } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useComboboxContext } from './use-combobox-context.ts'

defineOptions({ inheritAttrs: false })
defineProps<ComboboxHiddenInputProps>()

const combobox = useComboboxContext()
const attrs = useAttrs()

useForwardExpose()
</script>

<template>
  <ark.input v-bind="mergeProps(combobox.getHiddenInputProps(), attrs)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.input>
  <template v-if="combobox.multiple">
    <input v-for="value in combobox.value" :key="value" v-bind="combobox.getHiddenInputProps({ value })" />
  </template>
</template>
