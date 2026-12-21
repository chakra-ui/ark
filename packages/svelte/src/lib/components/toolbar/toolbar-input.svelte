<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { ItemProps, ItemState } from '@zag-js/toolbar'

  export interface ToolbarInputState extends ItemState {}
  export interface ToolbarInputBaseProps extends ItemProps, PolymorphicProps<'input', ToolbarInputState>, RefAttribute {}
  export interface ToolbarInputProps extends Assign<HTMLProps<'input'>, ToolbarInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { Ark } from '../factory/index.ts'
  import { useToolbarContext } from './use-toolbar-context.ts'

  let { ref = $bindable(null), ...props }: ToolbarInputProps = $props()

  const [itemProps, localProps] = $derived(
    createSplitProps<ItemProps>()(props, ['value', 'disabled', 'focusableWhenDisabled']),
  )

  const toolbar = useToolbarContext()
  const mergedProps = $derived(mergeProps(toolbar().getInputProps(itemProps), localProps))
</script>

<Ark as="input" bind:ref {...mergedProps} state={toolbar().getItemState(itemProps)} />
