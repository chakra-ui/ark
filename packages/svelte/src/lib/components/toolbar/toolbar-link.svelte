<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { LinkProps } from '@zag-js/toolbar'

  export interface ToolbarLinkBaseProps extends LinkProps, PolymorphicProps<'a'>, RefAttribute {}
  export interface ToolbarLinkProps extends Assign<HTMLProps<'a'>, ToolbarLinkBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { Ark } from '../factory/index.ts'
  import { useToolbarContext } from './use-toolbar-context.ts'

  let { ref = $bindable(null), ...props }: ToolbarLinkProps = $props()

  const [linkProps, localProps] = $derived(createSplitProps<LinkProps>()(props, ['value']))

  const toolbar = useToolbarContext()
  const mergedProps = $derived(mergeProps(toolbar().getLinkProps(linkProps), localProps))
</script>

<Ark as="a" bind:ref {...mergedProps} />
