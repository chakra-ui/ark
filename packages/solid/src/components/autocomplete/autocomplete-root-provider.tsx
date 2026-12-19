import type { RootState } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.tsx'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import type { UseAutocompleteReturn } from './use-autocomplete.ts'
import { AutocompleteProvider } from './use-autocomplete-context.ts'

interface RootProviderProps<T extends CollectionItem> {
  value: UseAutocompleteReturn<T>
}

export interface AutocompleteRootProviderState extends RootState {}

export interface AutocompleteRootProviderBaseProps<T extends CollectionItem>
  extends RootProviderProps<T>, UsePresenceProps, PolymorphicProps<'div', AutocompleteRootProviderState> {}
export interface AutocompleteRootProviderProps<T extends CollectionItem>
  extends HTMLProps<'div'>, AutocompleteRootProviderBaseProps<T> {}

export const AutocompleteRootProvider = <T extends CollectionItem>(props: AutocompleteRootProviderProps<T>) => {
  const [presenceProps, autocompleteProps] = splitPresenceProps(props)
  const [{ value: autocomplete }, localProps] = createSplitProps<RootProviderProps<T>>()(autocompleteProps, ['value'])

  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: autocomplete().open })))
  const mergedProps = mergeProps(() => autocomplete().getRootProps(), localProps)

  return (
    <AutocompleteProvider value={autocomplete}>
      <PresenceProvider value={apiPresence}>
        <ark.div {...mergedProps} state={autocomplete().getRootState()} />
      </PresenceProvider>
    </AutocompleteProvider>
  )
}

export type AutocompleteRootProviderComponent<P = {}> = <T extends CollectionItem>(
  props: Assign<AutocompleteRootProviderProps<T>, P>,
) => JSX.Element
