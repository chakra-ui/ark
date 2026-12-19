'use client'

import type { ItemProps, ItemState } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { AutocompleteItemProvider } from './use-autocomplete-item-context.ts'
import { AutocompleteItemPropsProvider } from './use-autocomplete-item-props-context.ts'

export interface AutocompleteItemState extends ItemState {}

export interface AutocompleteItemBaseProps extends ItemProps, PolymorphicProps<AutocompleteItemState> {}
export interface AutocompleteItemProps extends HTMLProps<'div'>, AutocompleteItemBaseProps {}

const splitItemProps = createSplitProps<ItemProps>()

export const AutocompleteItem = forwardRef<HTMLDivElement, AutocompleteItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['item', 'persistFocus'])
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getItemProps(itemProps), localProps)
  const itemState = autocomplete.getItemState(itemProps)

  return (
    <AutocompleteItemPropsProvider value={itemProps}>
      <AutocompleteItemProvider value={itemState}>
        <ark.div {...mergedProps} ref={ref} state={itemState} />
      </AutocompleteItemProvider>
    </AutocompleteItemPropsProvider>
  )
})

AutocompleteItem.displayName = 'AutocompleteItem'
