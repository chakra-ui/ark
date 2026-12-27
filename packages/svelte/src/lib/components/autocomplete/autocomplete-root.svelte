<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { Snippet } from 'svelte'
  import type { CollectionItem } from '../collection/index.ts'
  import type { UsePresenceProps } from '../presence/index.ts'
  import type { RootState } from '@zag-js/autocomplete'
  import type { UseAutocompleteProps } from './use-autocomplete.svelte.ts'

  export interface AutocompleteRootState extends RootState {}

  export interface AutocompleteRootBaseProps<T extends CollectionItem>
    extends
      Optional<UseAutocompleteProps<T>, 'id'>,
      UsePresenceProps,
      PolymorphicProps<'div', AutocompleteRootState>,
      RefAttribute {}

  export interface AutocompleteRootProps<T extends CollectionItem> extends Assign<
    HTMLProps<'div'>,
    AutocompleteRootBaseProps<T>
  > {}

  export type AutocompleteRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
    AutocompleteRootProps<T>,
    P
  >

  export type AutocompleteRootComponent<P = {}> = <T extends CollectionItem>(
    props: AutocompleteRootComponentProps<T, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CollectionItem">
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { PresenceProvider, splitPresenceProps, usePresence } from '../presence/index.ts'
  import { AutocompleteProvider } from './use-autocomplete-context.ts'
  import { useAutocomplete } from './use-autocomplete.svelte.ts'

  let {
    ref = $bindable(null),
    open = $bindable<boolean>(),
    value = $bindable<string>(),
    highlightedValue = $bindable<string | null>(),
    ...props
  }: AutocompleteRootProps<T> = $props()

  const [presenceProps, autocompleteProps] = $derived(splitPresenceProps(props))
  const [useAutocompleteProps, localProps] = $derived(
    createSplitProps<Optional<UseAutocompleteProps<T>, 'id'>>()(autocompleteProps, [
      'autoFocus',
      'autoHighlight',
      'collection',
      'defaultHighlightedValue',
      'defaultOpen',
      'defaultValue',
      'disabled',
      'dismissable',
      'form',
      'highlightedValue',
      'highlightOnHover',
      'id',
      'ids',
      'invalid',
      'loading',
      'loopFocus',
      'mode',
      'name',
      'navigate',
      'onHighlightChange',
      'onOpenChange',
      'onSelect',
      'onValueChange',
      'open',
      'openOnChange',
      'openOnClick',
      'openOnKeyPress',
      'pageSize',
      'placeholder',
      'positioning',
      'readOnly',
      'required',
      'scrollToIndexFn',
      'submitOnSelect',
      'translations',
      'value',
    ]),
  )

  const id = $props.id()

  const machineProps = $derived.by<UseAutocompleteProps<T>>(() => ({
    ...useAutocompleteProps,
    id: useAutocompleteProps.id ?? id,
    open,
    value,
    highlightedValue,
    onOpenChange(details) {
      useAutocompleteProps.onOpenChange?.(details)
      if (open !== undefined) open = details.open
    },
    onValueChange(details) {
      useAutocompleteProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
    onHighlightChange(details) {
      useAutocompleteProps.onHighlightChange?.(details)
      if (highlightedValue !== undefined) highlightedValue = details.highlightedValue
    },
  }))

  const autocomplete = useAutocomplete(() => machineProps)
  const presence = usePresence(() => ({ present: autocomplete().open, ...presenceProps }))
  const mergedProps = $derived(mergeProps(autocomplete().getRootProps(), localProps))

  AutocompleteProvider(autocomplete)
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} state={autocomplete().getRootState()} />
