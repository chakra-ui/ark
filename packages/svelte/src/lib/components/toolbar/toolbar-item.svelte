<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { ItemProps, ItemState } from '@zag-js/toolbar'

  export interface ToolbarItemState extends ItemState {}
  export interface ToolbarItemBaseProps extends ItemProps, PolymorphicProps<'button', ToolbarItemState>, RefAttribute {}
  export interface ToolbarItemProps extends Assign<HTMLProps<'button'>, ToolbarItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { Ark } from '../factory/index.ts'
  import { useToolbarContext } from './use-toolbar-context.ts'

  let { ref = $bindable(null), ...props }: ToolbarItemProps = $props()

  const [itemProps, localProps] = $derived(
    createSplitProps<ItemProps>()(props, ['value', 'disabled', 'focusableWhenDisabled']),
  )

  const toolbar = useToolbarContext()
  const mergedProps = $derived(mergeProps(toolbar().getItemProps(itemProps), localProps))
</script>

<Ark as="button" bind:ref {...mergedProps} state={toolbar().getItemState(itemProps)} />
