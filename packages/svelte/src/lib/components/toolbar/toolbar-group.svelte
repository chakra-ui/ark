<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { GroupProps } from '@zag-js/toolbar'

  export interface ToolbarGroupBaseProps extends GroupProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface ToolbarGroupProps extends Assign<HTMLProps<'div'>, ToolbarGroupBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { Ark } from '../factory/index.ts'
  import { useToolbarContext } from './use-toolbar-context.ts'

  let { ref = $bindable(null), ...props }: ToolbarGroupProps = $props()

  const [groupProps, localProps] = $derived(createSplitProps<GroupProps>()(props, ['value', 'disabled']))

  const toolbar = useToolbarContext()
  const mergedProps = $derived(mergeProps(toolbar().getGroupProps(groupProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps} />
