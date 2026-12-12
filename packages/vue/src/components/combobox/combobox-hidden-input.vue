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
  <ark.input v-bind="mergeProps(combobox.getHiddenInputProps(), attrs)" />
  <template v-if="combobox.multiple">
    <ark.input
      v-for="value in combobox.value"
      :key="value"
      v-bind="mergeProps(combobox.getHiddenInputProps({ value }), attrs)"
    />
  </template>
</template>
