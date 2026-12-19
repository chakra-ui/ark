<script module lang="ts">
  import type { ContentProps, ContentState } from '@zag-js/menu'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface MenuContentState extends ContentState {}
  export interface MenuContentBaseProps extends ContentProps, PolymorphicProps<'div', MenuContentState>, RefAttribute {}
  export interface MenuContentProps extends Assign<HTMLProps<'div'>, MenuContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { untrack } from 'svelte'
  import { Ark } from '../factory/index.ts'
  import { usePresence, usePresenceContext } from '../presence/index.ts'
  import { MenuContentValueProvider } from './use-menu-content-value-context.ts'
  import { useMenuContext } from './use-menu-context.ts'

  let { ref = $bindable(null), value, ...props }: MenuContentProps = $props()

  const menu = useMenuContext()
  const contentProps = $derived({ value })
  const presence = untrack(() => value === undefined)
    ? usePresenceContext()
    : usePresence(() => ({ present: menu().getContentState({ value }).open }))
  const mergedProps = $derived(mergeProps(menu().getContentProps(contentProps), presence().getPresenceProps(), props))

  MenuContentValueProvider(() => value)

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={menu().getContentState(contentProps)} />
{/if}
