<script module lang="ts">
  import type { ViewportState } from '@zag-js/menu'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface MenuViewportState extends ViewportState {}
  export interface MenuViewportBaseProps extends PolymorphicProps<'div', MenuViewportState>, RefAttribute {}
  export interface MenuViewportProps extends Assign<HTMLProps<'div'>, MenuViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresenceContext } from '../presence/index.ts'
  import { useMenuContext } from './use-menu-context.ts'

  let { ref = $bindable(null), ...props }: MenuViewportProps = $props()

  const menu = useMenuContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(menu().getViewportProps(), presence().getPresenceProps(), props))

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={menu().getViewportState()} />
{/if}
