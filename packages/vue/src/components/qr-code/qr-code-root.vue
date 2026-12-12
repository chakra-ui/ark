<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps } from '../factory.ts'
import type { RootEmits, RootProps } from './qr-code.types.ts'

export interface QrCodeRootBaseProps extends RootProps, PolymorphicProps {}
export interface QrCodeRootProps
  extends
    QrCodeRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
export interface QrCodeRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useQrCode } from './use-qr-code.ts'
import { QrCodeProvider } from './use-qr-code-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = withDefaults(defineProps<QrCodeRootProps>(), {
  excavate: undefined,
} satisfies BooleanDefaults<RootProps>)

const emits = defineEmits<QrCodeRootEmits>()
const qrCode = useQrCode(props, emits)

QrCodeProvider(qrCode)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="qrCode.getRootProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
