<script lang="ts">
import type { RootState } from '@zag-js/signature-pad'
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps, PolymorphicSlots } from '../factory.ts'
import type { RootEmits, RootProps } from './signature-pad.types.ts'

export interface SignaturePadRootState extends RootState {}
export interface SignaturePadRootBaseProps extends RootProps, PolymorphicProps {}
export interface SignaturePadRootProps
  extends
    SignaturePadRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
export interface SignaturePadRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useSignaturePad } from './use-signature-pad.ts'
import { SignaturePadProvider } from './use-signature-pad-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<SignaturePadRootBaseProps>(), {
  readOnly: undefined,
  disabled: undefined,
  invalid: undefined,
  required: undefined,
} satisfies BooleanDefaults<RootProps>)

defineSlots<PolymorphicSlots<SignaturePadRootState>>()

const emits = defineEmits<SignaturePadRootEmits>()

const signaturepad = useSignaturePad(props, emits)
SignaturePadProvider(signaturepad)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="signaturepad.getRootProps()" :state="signaturepad.getRootState()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
