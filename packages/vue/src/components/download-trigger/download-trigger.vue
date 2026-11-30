<script lang="ts">
import type { ButtonHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'
import type { UseDownloadProps } from './use-download.ts'

export interface DownloadTriggerBaseProps extends PolymorphicProps, UseDownloadProps {}

export interface DownloadTriggerProps
  extends
    DownloadTriggerBaseProps,
    /**
     * @vue-ignore
     */
    ButtonHTMLAttributes {}
</script>

<script setup lang="ts">
import { useAttrs } from 'vue'
import { ark } from '../factory.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { useDownload } from './use-download.ts'

defineOptions({ inheritAttrs: false })

const props = defineProps<DownloadTriggerProps>()
const attrs = useAttrs()
const withoutClick = ({ onClick: _, ...rest }: Record<string, unknown>) => rest

const { download } = useDownload(() => ({
  fileName: props.fileName,
  mimeType: props.mimeType,
  data: props.data,
}))

const handleClick = (e: MouseEvent) => {
  const onClick = attrs.onClick as ((e: MouseEvent) => void) | ((e: MouseEvent) => void)[] | undefined
  for (const handler of [onClick].flat()) handler?.(e)
  if (e.defaultPrevented) return
  download()
}

useForwardExpose()
</script>

<template>
  <ark.button type="button" v-bind="withoutClick($attrs)" :as-child="asChild" @click="handleClick">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.button>
</template>
