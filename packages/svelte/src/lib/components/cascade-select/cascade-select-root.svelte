<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { Snippet } from 'svelte'
  import type { TreeNode as CascadeSelectNode } from '../collection/index.ts'
  import type { RootState } from '@zag-js/cascade-select'
  import type { UseCascadeSelectProps } from './use-cascade-select.svelte.ts'

  export interface CascadeSelectRootState extends RootState {}

  export interface CascadeSelectRootBaseProps<T extends CascadeSelectNode = CascadeSelectNode>
    extends
      Optional<UseCascadeSelectProps<T>, 'id'>,
      UsePresenceProps,
      PolymorphicProps<'div', CascadeSelectRootState>,
      RefAttribute {}

  export interface CascadeSelectRootProps<T extends CascadeSelectNode = CascadeSelectNode> extends Assign<
    HTMLProps<'div'>,
    CascadeSelectRootBaseProps<T>
  > {}

  export type CascadeSelectRootComponentProps<T extends CascadeSelectNode = CascadeSelectNode, P = {}> = Assign<
    CascadeSelectRootProps<T>,
    P
  >

  export type CascadeSelectRootComponent<P = {}> = <T extends CascadeSelectNode>(
    props: CascadeSelectRootComponentProps<T, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CascadeSelectNode = CascadeSelectNode">
  import { Ark } from '$lib/components/factory'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { PresenceProvider, splitPresenceProps, usePresence, type UsePresenceProps } from '../presence/index.ts'
  import { CascadeSelectProvider } from './use-cascade-select-context.ts'
  import { useCascadeSelect } from './use-cascade-select.svelte.ts'

  let {
    ref = $bindable(null),
    value = $bindable<string[][] | undefined>(),
    open = $bindable<boolean>(),
    highlightedValue = $bindable<string[] | undefined>(),
    ...props
  }: CascadeSelectRootProps<T> = $props()

  const [presenceProps, cascadeSelectProps] = $derived(splitPresenceProps(props))
  const [useCascadeSelectProps, localProps] = $derived(
    createSplitProps<Optional<UseCascadeSelectProps<T>, 'id'>>()(cascadeSelectProps, [
      'allowParentSelection',
      'closeOnSelect',
      'collection',
      'defaultHighlightedValue',
      'defaultOpen',
      'defaultValue',
      'disabled',
      'dismissable',
      'finalFocusEl',
      'form',
      'formatValue',
      'highlightTrigger',
      'highlightedValue',
      'id',
      'ids',
      'initialFocusEl',
      'invalid',
      'loopFocus',
      'multiple',
      'name',
      'onHighlightChange',
      'onOpenChange',
      'onValueChange',
      'open',
      'positioning',
      'readOnly',
      'required',
      'scrollToIndexFn',
      'value',
    ]),
  )

  const providedId = $props.id()
  const machineProps = $derived.by<UseCascadeSelectProps<T>>(() => ({
    ...useCascadeSelectProps,
    id: props.id ?? providedId,
    value,
    open,
    highlightedValue,
    onValueChange(details) {
      useCascadeSelectProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
    onOpenChange(details) {
      useCascadeSelectProps.onOpenChange?.(details)
      if (open !== undefined) open = details.open
    },
    onHighlightChange(details) {
      useCascadeSelectProps.onHighlightChange?.(details)
      if (highlightedValue !== undefined) highlightedValue = details.highlightedValue
    },
  }))

  const cascadeSelect = useCascadeSelect(() => machineProps)
  const presence = usePresence(() => ({ present: cascadeSelect().open, ...presenceProps }))
  const mergedProps = $derived(mergeProps(cascadeSelect().getRootProps(), localProps))

  CascadeSelectProvider(cascadeSelect)
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} state={cascadeSelect().getRootState()} />
