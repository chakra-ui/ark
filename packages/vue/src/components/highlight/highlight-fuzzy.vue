<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { UseHighlightFuzzyProps } from './use-highlight-fuzzy.ts'

export interface HighlightFuzzyBaseProps extends UseHighlightFuzzyProps {}

export interface HighlightFuzzyProps
  extends
    HighlightFuzzyBaseProps,
    /**
     * @vue-ignore
     */
    HTMLAttributes {}
</script>

<script lang="ts" setup>
import { useHighlightFuzzy } from './use-highlight-fuzzy.ts'

defineOptions({ inheritAttrs: false })

const props = defineProps<HighlightFuzzyProps>()

if (typeof props.text !== 'string') {
  throw new Error('[ark-ui/highlight] text must be a string')
}

const chunks = useHighlightFuzzy(props)
</script>

<template>
  <template v-for="chunk in chunks">
    <mark v-if="chunk.match" v-bind="$attrs">{{ chunk.text }}</mark>
    <template v-else>
      {{ chunk.text }}
    </template>
  </template>
</template>
