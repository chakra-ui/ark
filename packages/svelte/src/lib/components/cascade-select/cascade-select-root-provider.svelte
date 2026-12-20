<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { TreeNode as CascadeSelectNode } from '../collection/index.ts'
  import type { RootState } from '@zag-js/cascade-select'
  import type { UseCascadeSelectReturn } from './use-cascade-select.svelte.ts'

  export interface CascadeSelectRootProviderState extends RootState {}

  export interface CascadeSelectRootProviderBaseProps<T extends CascadeSelectNode = CascadeSelectNode>
    extends PolymorphicProps<'div', CascadeSelectRootProviderState>, UsePresenceProps, RefAttribute {
    value: UseCascadeSelectReturn<T>
  }

  export interface CascadeSelectRootProviderProps<T extends CascadeSelectNode = CascadeSelectNode> extends Assign<
    HTMLProps<'div'>,
    CascadeSelectRootProviderBaseProps<T>
  > {}

  export type CascadeSelectRootProviderComponent<P = {}> = <T extends CascadeSelectNode>(
    props: Assign<CascadeSelectRootProviderProps<T>, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CascadeSelectNode = CascadeSelectNode">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { CascadeSelectProvider } from './use-cascade-select-context.ts'
  import { PresenceProvider, splitPresenceProps, usePresence, type UsePresenceProps } from '../presence/index.ts'
  import type { Snippet } from 'svelte'

  let { ref = $bindable(null), ...props }: CascadeSelectRootProviderProps<T> = $props()

  const [presenceProps, localProps] = $derived(splitPresenceProps(props))

  const presence = usePresence(() => ({ present: props.value().open, ...presenceProps }))

  const mergedProps = $derived(mergeProps(props.value().getRootProps(), localProps))

  CascadeSelectProvider(() => props.value())
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} state={props.value().getRootState()} />
