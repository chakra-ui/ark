import type { RootState } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.tsx'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseAutocompleteProps, useAutocomplete } from './use-autocomplete.ts'
import { AutocompleteProvider } from './use-autocomplete-context.ts'

export interface AutocompleteRootState extends RootState {}

export interface AutocompleteRootBaseProps<T extends CollectionItem>
  extends UseAutocompleteProps<T>, UsePresenceProps, PolymorphicProps<'div', AutocompleteRootState> {}

export interface AutocompleteRootProps<T extends CollectionItem>
  extends Omit<HTMLProps<'div'>, 'onSelect'>, AutocompleteRootBaseProps<T> {}

export const AutocompleteRoot = <T extends CollectionItem>(props: AutocompleteRootProps<T>) => {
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

  const api = useAutocomplete(useAutocompleteProps)
  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: api().open })))
  const mergedProps = mergeProps(() => api().getRootProps(), localProps)

  return (
    <AutocompleteProvider value={api}>
      <PresenceProvider value={apiPresence}>
        <ark.div {...mergedProps} state={api().getRootState()} />
      </PresenceProvider>
    </AutocompleteProvider>
  )
}

export type AutocompleteRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
  AutocompleteRootProps<T>,
  P
>

export type AutocompleteRootComponent<P = {}> = <T extends CollectionItem>(
  props: AutocompleteRootComponentProps<T, P>,
) => JSX.Element
