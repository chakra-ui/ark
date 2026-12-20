<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface CascadeSelectItemIndicatorBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface CascadeSelectItemIndicatorProps extends Assign<
    HTMLProps<'span'>,
    CascadeSelectItemIndicatorBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useCascadeSelectContext } from './use-cascade-select-context.ts'
  import { useCascadeSelectItemPropsContext } from './use-cascade-select-item-props-context.ts'

  let { ref = $bindable(null), ...props }: CascadeSelectItemIndicatorProps = $props()
  const cascadeSelect = useCascadeSelectContext()
  const itemProps = useCascadeSelectItemPropsContext()
  const mergedProps = $derived(mergeProps(cascadeSelect().getItemIndicatorProps(itemProps()), props))
</script>

<Ark as="span" bind:ref {...mergedProps} />
