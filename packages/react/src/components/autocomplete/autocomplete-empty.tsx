'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteEmptyBaseProps extends PolymorphicProps {}
export interface AutocompleteEmptyProps extends HTMLProps<'div'>, AutocompleteEmptyBaseProps {}

export const AutocompleteEmpty = forwardRef<HTMLDivElement, AutocompleteEmptyProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getEmptyProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

AutocompleteEmpty.displayName = 'AutocompleteEmpty'
