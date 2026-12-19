'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useAutocompleteItemPropsContext } from './use-autocomplete-item-props-context.ts'

export interface AutocompleteItemTextBaseProps extends PolymorphicProps {}
export interface AutocompleteItemTextProps extends HTMLProps<'span'>, AutocompleteItemTextBaseProps {}

export const AutocompleteItemText = forwardRef<HTMLSpanElement, AutocompleteItemTextProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const itemProps = useAutocompleteItemPropsContext()
  const mergedProps = mergeProps(autocomplete.getItemTextProps(itemProps), props)

  return <ark.span {...mergedProps} ref={ref} />
})

AutocompleteItemText.displayName = 'AutocompleteItemText'
