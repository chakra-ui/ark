<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface CascadeSelectIndicatorBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface CascadeSelectIndicatorProps extends Assign<HTMLProps<'span'>, CascadeSelectIndicatorBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useCascadeSelectContext } from './use-cascade-select-context.ts'

  let { ref = $bindable(null), ...props }: CascadeSelectIndicatorProps = $props()
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = $derived(mergeProps(cascadeSelect().getIndicatorProps(), props))
</script>

<Ark as="span" bind:ref {...mergedProps} />
