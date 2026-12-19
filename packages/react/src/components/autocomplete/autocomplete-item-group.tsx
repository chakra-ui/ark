'use client'

import type { ItemGroupProps } from '@zag-js/autocomplete'
import { mergeProps } from '@zag-js/react'
import { forwardRef, useId } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { AutocompleteItemGroupPropsProvider } from './use-autocomplete-item-group-props-context.ts'

export interface AutocompleteItemGroupBaseProps extends PolymorphicProps {}
export interface AutocompleteItemGroupProps extends HTMLProps<'div'>, AutocompleteItemGroupBaseProps {}

const splitItemGroupProps = createSplitProps<Partial<ItemGroupProps>>()

export const AutocompleteItemGroup = forwardRef<HTMLDivElement, AutocompleteItemGroupProps>((props, ref) => {
  const id = useId()
  const [_itemGroupProps, localProps] = splitItemGroupProps(props, ['id'])
  const itemGroupProps = { id, ..._itemGroupProps }

  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getItemGroupProps(itemGroupProps), localProps)

  return (
    <AutocompleteItemGroupPropsProvider value={itemGroupProps}>
      <ark.div {...mergedProps} ref={ref} />
    </AutocompleteItemGroupPropsProvider>
  )
})

AutocompleteItemGroup.displayName = 'AutocompleteItemGroup'
