<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface ToolbarSeparatorBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface ToolbarSeparatorProps extends Assign<HTMLProps<'div'>, ToolbarSeparatorBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useToolbarContext } from './use-toolbar-context.ts'

  let { ref = $bindable(null), ...props }: ToolbarSeparatorProps = $props()

  const toolbar = useToolbarContext()
  const mergedProps = $derived(mergeProps(toolbar().getSeparatorProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
