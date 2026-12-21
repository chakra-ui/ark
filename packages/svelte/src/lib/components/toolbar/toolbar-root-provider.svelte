<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseToolbarReturn } from './use-toolbar.svelte.ts'

  interface RootProviderProps {
    value: UseToolbarReturn
  }

  export interface ToolbarRootProviderBaseProps extends RootProviderProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface ToolbarRootProviderProps extends Assign<HTMLProps<'div'>, ToolbarRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { ToolbarProvider } from './use-toolbar-context.ts'

  let { ref = $bindable(null), value, ...props }: ToolbarRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  ToolbarProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
