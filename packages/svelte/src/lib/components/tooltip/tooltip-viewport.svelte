<script module lang="ts">
  import type { ViewportState } from '@zag-js/tooltip'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface TooltipViewportState extends ViewportState {}
  export interface TooltipViewportBaseProps extends PolymorphicProps<'div', TooltipViewportState>, RefAttribute {}
  export interface TooltipViewportProps extends Assign<HTMLProps<'div'>, TooltipViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresenceContext } from '../presence/index.ts'
  import { useTooltipContext } from './use-tooltip-context.ts'

  let { ref = $bindable(null), ...props }: TooltipViewportProps = $props()

  const tooltip = useTooltipContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(tooltip().getViewportProps(), presence().getPresenceProps(), props))

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={tooltip().getViewportState()} />
{/if}
