'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteListBaseProps extends PolymorphicProps {}
export interface AutocompleteListProps extends HTMLProps<'div'>, AutocompleteListBaseProps {}

export const AutocompleteList = forwardRef<HTMLDivElement, AutocompleteListProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getListProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

AutocompleteList.displayName = 'AutocompleteList'
