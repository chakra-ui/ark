<script module lang="ts">
  import type { ViewportState } from '@zag-js/popover'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface PopoverViewportState extends ViewportState {}
  export interface PopoverViewportBaseProps extends PolymorphicProps<'div', PopoverViewportState>, RefAttribute {}
  export interface PopoverViewportProps extends Assign<HTMLProps<'div'>, PopoverViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresenceContext } from '../presence/index.ts'
  import { usePopoverContext } from './use-popover-context.ts'

  let { ref = $bindable(null), ...props }: PopoverViewportProps = $props()

  const popover = usePopoverContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(popover().getViewportProps(), presence().getPresenceProps(), props))

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={popover().getViewportState()} />
{/if}
