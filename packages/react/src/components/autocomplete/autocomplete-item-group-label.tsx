'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import { useAutocompleteItemGroupPropsContext } from './use-autocomplete-item-group-props-context.ts'

export interface AutocompleteItemGroupLabelBaseProps extends PolymorphicProps {}
export interface AutocompleteItemGroupLabelProps extends HTMLProps<'div'>, AutocompleteItemGroupLabelBaseProps {}

export const AutocompleteItemGroupLabel = forwardRef<HTMLDivElement, AutocompleteItemGroupLabelProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const itemGroupProps = useAutocompleteItemGroupPropsContext()
  const mergedProps = mergeProps(autocomplete.getItemGroupLabelProps({ htmlFor: itemGroupProps.id }), props)

  return <ark.div {...mergedProps} ref={ref} />
})

AutocompleteItemGroupLabel.displayName = 'AutocompleteItemGroupLabel'
