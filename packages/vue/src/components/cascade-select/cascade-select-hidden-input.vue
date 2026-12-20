<script lang="ts">
import type { InputHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface CascadeSelectHiddenInputBaseProps extends PolymorphicProps {}
export interface CascadeSelectHiddenInputProps
  extends
    CascadeSelectHiddenInputBaseProps,
    /**
     * @vue-ignore
     */
    InputHTMLAttributes {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useFieldContext } from '../field/index.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

defineProps<CascadeSelectHiddenInputProps>()
const cascadeSelect = useCascadeSelectContext()
const field = useFieldContext()

useForwardExpose()
</script>

<template>
  <ark.input :aria-describedby="field?.ariaDescribedby" v-bind="cascadeSelect.getHiddenInputProps()" />
</template>
