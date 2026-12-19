<script module lang="ts">
  import type { ContentProps, ContentState } from '@zag-js/hover-card'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface HoverCardContentState extends ContentState {}
  export interface HoverCardContentBaseProps
    extends ContentProps, PolymorphicProps<'div', HoverCardContentState>, RefAttribute {}
  export interface HoverCardContentProps extends Assign<HTMLProps<'div'>, HoverCardContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { untrack } from 'svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresence, usePresenceContext } from '../presence/index.ts'
  import { useHoverCardContext } from './use-hover-card-context.ts'

  let { ref = $bindable(null), value, ...props }: HoverCardContentProps = $props()

  const hoverCard = useHoverCardContext()
  const contentProps = $derived({ value })
  const presence = untrack(() => value === undefined)
    ? usePresenceContext()
    : usePresence(() => ({ present: hoverCard().getContentState({ value }).open }))
  const mergedProps = $derived(
    mergeProps(hoverCard().getContentProps(contentProps), presence().getPresenceProps(), props),
  )

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={hoverCard().getContentState(contentProps)} />
{/if}
