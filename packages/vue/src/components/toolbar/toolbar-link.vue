<script lang="ts">
import type { LinkProps } from '@zag-js/toolbar'
import type { AnchorHTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface ToolbarLinkBaseProps extends LinkProps, PolymorphicProps {}
export interface ToolbarLinkProps
  extends
    ToolbarLinkBaseProps,
    /**
     * @vue-ignore
     */
    AnchorHTMLAttributes {}
</script>

<script setup lang="ts">
import { ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'

const props = defineProps<ToolbarLinkProps>()
const toolbar = useToolbarContext()

useForwardExpose()
</script>

<template>
  <ark.a v-bind="toolbar.getLinkProps(props)" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.a>
</template>
