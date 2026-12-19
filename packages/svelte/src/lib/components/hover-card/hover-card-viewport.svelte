<script module lang="ts">
  import type { ViewportState } from '@zag-js/hover-card'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface HoverCardViewportState extends ViewportState {}
  export interface HoverCardViewportBaseProps extends PolymorphicProps<'div', HoverCardViewportState>, RefAttribute {}
  export interface HoverCardViewportProps extends Assign<HTMLProps<'div'>, HoverCardViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresenceContext } from '../presence/index.ts'
  import { useHoverCardContext } from './use-hover-card-context.ts'

  let { ref = $bindable(null), ...props }: HoverCardViewportProps = $props()

  const hoverCard = useHoverCardContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(hoverCard().getViewportProps(), presence().getPresenceProps(), props))

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={hoverCard().getViewportState()} />
{/if}
