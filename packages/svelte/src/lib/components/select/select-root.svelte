<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { Snippet } from 'svelte'
  import type { CollectionItem } from '../collection/index.ts'
  import type { RootState } from '@zag-js/select'
  import type { UseSelectProps } from './use-select.svelte.ts'

  export interface SelectRootState extends RootState {}

  export interface SelectRootBaseProps<T extends CollectionItem = CollectionItem>
    extends
      Optional<UseSelectProps<T>, 'id'>,
      UsePresenceProps,
      PolymorphicProps<'div', SelectRootState>,
      RefAttribute {}

  export interface SelectRootProps<T extends CollectionItem = CollectionItem> extends Assign<
    HTMLProps<'div'>,
    SelectRootBaseProps<T>
  > {}

  export type SelectRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
    SelectRootProps<T>,
    P
  >

  export type SelectRootComponent<P = {}> = <T extends CollectionItem>(props: SelectRootComponentProps<T, P>) => Snippet
</script>

<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import { Ark } from '$lib/components/factory'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { PresenceProvider, splitPresenceProps, usePresence, type UsePresenceProps } from '../presence/index.ts'
  import { SelectProvider } from './use-select-context.ts'
  import { useSelect } from './use-select.svelte.ts'

  let {
    ref = $bindable(null),
    value = $bindable<string[] | undefined>(),
    open = $bindable<boolean>(),
    highlightedValue = $bindable<string | null>(),
    ...props
  }: SelectRootProps<T> = $props()

  const [presenceProps, selectProps] = $derived(splitPresenceProps(props))
  const [useSelectProps, localProps] = $derived(
    createSplitProps<Optional<UseSelectProps<T>, 'id'>>()(selectProps, [
      'alignItemWithTrigger',
      'autoComplete',
      'closeOnSelect',
      'collection',
      'defaultHighlightedValue',
      'defaultOpen',
      'defaultValue',
      'deselectable',
      'disabled',
      'dismissable',
      'finalFocusEl',
      'form',
      'highlightedValue',
      'highlightOnHover',
      'id',
      'ids',
      'initialFocusEl',
      'invalid',
      'loopFocus',
      'maxSelected',
      'modal',
      'multiple',
      'name',
      'onHighlightChange',
      'onOpenChange',
      'onSelect',
      'onValueChange',
      'open',
      'pageSize',
      'popupType',
      'positioning',
      'readOnly',
      'required',
      'scrollToIndexFn',
      'translations',
      'value',
      'virtualFocus',
    ]),
  )

  const providedId = $props.id()
  const machineProps = $derived.by<UseSelectProps<T>>(() => ({
    ...useSelectProps,
    id: props.id ?? providedId,
    value,
    open,
    highlightedValue,
    onValueChange(details) {
      useSelectProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
    onOpenChange(details) {
      useSelectProps.onOpenChange?.(details)
      if (open !== undefined) open = details.open
    },
    onHighlightChange(details) {
      useSelectProps.onHighlightChange?.(details)
      if (highlightedValue !== undefined) highlightedValue = details.highlightedValue
    },
  }))

  const select = useSelect(() => machineProps)
  const presence = usePresence(() => ({ present: select().open, ...presenceProps }))
  const mergedProps = $derived(mergeProps(select().getRootProps(), localProps))

  SelectProvider(select)
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} state={select().getRootState()} />
