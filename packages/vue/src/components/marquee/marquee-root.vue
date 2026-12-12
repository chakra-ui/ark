<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { BooleanDefaults } from '../../types.ts'
import type { PolymorphicProps } from '../factory.ts'
import type { RootEmits, RootProps } from './marquee.types.ts'

export interface MarqueeRootBaseProps extends RootProps, PolymorphicProps {}
export interface MarqueeRootProps
  extends
    MarqueeRootBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
export interface MarqueeRootEmits extends RootEmits {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../../utils/use-forward-expose.ts'
import { ark } from '../factory.ts'
import { useMarquee } from './use-marquee.ts'
import { MarqueeProvider } from './use-marquee-context.ts'

const props = withDefaults(defineProps<MarqueeRootProps>(), {
  autoFill: undefined,
  defaultPlaying: undefined,
  pauseOnInteraction: undefined,
  playing: undefined,
  reverse: undefined,
} satisfies BooleanDefaults<RootProps>)

const emits = defineEmits<MarqueeRootEmits>()

const marquee = useMarquee(props, emits)
MarqueeProvider(marquee)

useForwardExpose()
</script>

<template>
  <ark.div v-bind="marquee.getRootProps()" :as-child="asChild">
    <template v-if="$slots.render" #render="scope">
      <slot name="render" v-bind="scope" />
    </template>
    <template v-else #default>
      <slot />
    </template>
  </ark.div>
</template>
