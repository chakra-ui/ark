<script lang="ts">
import type { SelectHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ColorPickerFormatSelectBaseProps extends PolymorphicProps {}
export interface ColorPickerFormatSelectProps
  extends
    ColorPickerFormatSelectBaseProps,
    /**
     * @vue-ignore
     */
    SelectHTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useColorPickerContext } from './use-color-picker-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

defineProps<ColorPickerFormatSelectProps>()
const colorPicker = useColorPickerContext()

const formats = ['rgba', 'hsla', 'hsba', 'oklab', 'oklch']

useForwardExpose()
</script>

<template>
  <ark.select v-bind="colorPicker.getFormatSelectProps()">
    <slot>
      <ark.option v-for="format in formats" :key="format" :value="format">
        {{ format }}
      </ark.option>
    </slot>
  </ark.select>
</template>
