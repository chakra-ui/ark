<script module lang="ts">
  import type { ListProps } from '@zag-js/menu'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface MenuListBaseProps extends ListProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface MenuListProps extends Assign<HTMLProps<'div'>, MenuListBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useMenuContentValueContext } from './use-menu-content-value-context.ts'
  import { useMenuContext } from './use-menu-context.ts'

  let { ref = $bindable(null), value, ...props }: MenuListProps = $props()

  const menu = useMenuContext()
  const contentValue = useMenuContentValueContext()
  const mergedProps = $derived(mergeProps(menu().getListProps({ value: value ?? contentValue?.() }), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
