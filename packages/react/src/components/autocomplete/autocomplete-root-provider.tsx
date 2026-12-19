'use client'

import { mergeProps } from '@zag-js/react'
import { type JSX, type Ref, type RefAttributes, forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import type { UseAutocompleteReturn } from './use-autocomplete.ts'
import { AutocompleteProvider } from './use-autocomplete-context.ts'
import type { RootState } from '@zag-js/autocomplete'

interface RootProviderProps<T extends CollectionItem> {
  value: UseAutocompleteReturn<T>
}

export interface AutocompleteRootProviderState extends RootState {}

export interface AutocompleteRootProviderBaseProps<T extends CollectionItem>
  extends RootProviderProps<T>, UsePresenceProps, PolymorphicProps<AutocompleteRootProviderState> {}
export interface AutocompleteRootProviderProps<T extends CollectionItem>
  extends HTMLProps<'div'>, AutocompleteRootProviderBaseProps<T> {}

const AutocompleteImpl = <T extends CollectionItem>(
  props: AutocompleteRootProviderProps<T>,
  ref: Ref<HTMLDivElement>,
) => {
  const [presenceProps, autocompleteProps] = splitPresenceProps(props)
  const [{ value: autocomplete }, localProps] = createSplitProps<RootProviderProps<T>>()(autocompleteProps, ['value'])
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

export type AutocompleteRootProviderComponent<P = {}> = <T extends CollectionItem>(
  props: Assign<AutocompleteRootProviderProps<T>, P> & RefAttributes<HTMLDivElement>,
) => JSX.Element

export const AutocompleteRootProvider = forwardRef(AutocompleteImpl) as AutocompleteRootProviderComponent
