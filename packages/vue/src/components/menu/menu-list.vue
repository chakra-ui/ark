<script lang="ts">
import type { ListProps } from '@zag-js/menu'
import type { HTMLAttributes } from 'vue'
import type { PolymorphicProps } from '../factory.ts'

export interface MenuListBaseProps extends ListProps, PolymorphicProps {}
export interface MenuListProps
  extends
    MenuListBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useMenuContentValueContext } from './use-menu-content-value-context.ts'
import { useMenuContext } from './use-menu-context.ts'

const props = defineProps<MenuListProps>()
const menu = useMenuContext()
const contentValue = useMenuContentValueContext(computed(() => undefined))

const listProps = computed(() => menu.value.getListProps({ value: props.value ?? contentValue.value }))

useForwardExpose()
</script>

<template>
  <ark.div v-bind="listProps" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
