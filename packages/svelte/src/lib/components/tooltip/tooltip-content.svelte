<script module lang="ts">
  import type { ContentProps, ContentState } from '@zag-js/tooltip'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface TooltipContentState extends ContentState {}
  export interface TooltipContentBaseProps
    extends ContentProps, PolymorphicProps<'div', TooltipContentState>, RefAttribute {}
  export interface TooltipContentProps extends Assign<HTMLProps<'div'>, TooltipContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { untrack } from 'svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresence, usePresenceContext } from '../presence/index.ts'
  import { useTooltipContext } from './use-tooltip-context.ts'

  let { ref = $bindable(null), value, ...props }: TooltipContentProps = $props()

  const tooltip = useTooltipContext()
  const contentProps = $derived({ value })
  const presence = untrack(() => value === undefined)
    ? usePresenceContext()
    : usePresence(() => ({ present: tooltip().getContentState({ value }).open }))
  const mergedProps = $derived(
    mergeProps(tooltip().getContentProps(contentProps), presence().getPresenceProps(), props),
  )

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={tooltip().getContentState(contentProps)} />
{/if}
