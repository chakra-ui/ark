'use client'

import { mergeProps } from '@zag-js/react'
import { type JSX, type Ref, type RefAttributes, forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import { type UseAutocompleteProps, useAutocomplete } from './use-autocomplete.ts'
import { AutocompleteProvider } from './use-autocomplete-context.ts'
import type { RootState } from '@zag-js/autocomplete'

export interface AutocompleteRootState extends RootState {}

export interface AutocompleteRootBaseProps<T extends CollectionItem>
  extends UseAutocompleteProps<T>, UsePresenceProps, PolymorphicProps<AutocompleteRootState> {}
export interface AutocompleteRootProps<T extends CollectionItem> extends Assign<
  HTMLProps<'div'>,
  AutocompleteRootBaseProps<T>
> {}

const AutocompleteImpl = <T extends CollectionItem>(props: AutocompleteRootProps<T>, ref: Ref<HTMLDivElement>) => {
  const [presenceProps, autocompleteProps] = splitPresenceProps(props)
  const [useAutocompleteProps, localProps] = createSplitProps<UseAutocompleteProps<T>>()(autocompleteProps, [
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
  ])
  const autocomplete = useAutocomplete(useAutocompleteProps)
  const presence = usePresence(mergeProps({ present: autocomplete.open }, presenceProps))
  const mergedProps = mergeProps(autocomplete.getRootProps(), localProps)

  return (
    <AutocompleteProvider value={autocomplete}>
      <PresenceProvider value={presence}>
        <ark.div {...mergedProps} ref={ref} state={autocomplete.getRootState()} />
      </PresenceProvider>
    </AutocompleteProvider>
  )
}

export type AutocompleteRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
  AutocompleteRootProps<T>,
  P
> &
  RefAttributes<HTMLDivElement>

export type AutocompleteRootComponent<P = {}> = <T extends CollectionItem>(
  props: AutocompleteRootComponentProps<T, P>,
) => JSX.Element

export const AutocompleteRoot = forwardRef(AutocompleteImpl) as AutocompleteRootComponent
