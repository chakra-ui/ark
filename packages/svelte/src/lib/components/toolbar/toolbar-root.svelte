<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseToolbarProps } from './use-toolbar.svelte.ts'

  export interface ToolbarRootBaseProps
    extends Optional<UseToolbarProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface ToolbarRootProps extends Assign<HTMLProps<'div'>, ToolbarRootBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { ToolbarProvider } from './use-toolbar-context.ts'
  import { useToolbar } from './use-toolbar.svelte.ts'

  let { ref = $bindable(null), ...props }: ToolbarRootProps = $props()

  const [useToolbarProps, localProps] = $derived(
    createSplitProps<Optional<UseToolbarProps, 'id'>>()(props, ['disabled', 'id', 'ids', 'loopFocus', 'orientation']),
  )

  const id = $props.id()

  const machineProps = $derived.by<UseToolbarProps>(() => ({
    ...useToolbarProps,
    id: useToolbarProps.id ?? id,
  }))

  const toolbar = useToolbar(() => machineProps)
  const mergedProps = $derived(mergeProps(toolbar().getRootProps(), localProps))

  ToolbarProvider(toolbar)
</script>

<Ark as="div" bind:ref {...mergedProps} />
