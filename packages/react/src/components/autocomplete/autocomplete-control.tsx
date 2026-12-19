'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteControlBaseProps extends PolymorphicProps {}
export interface AutocompleteControlProps extends HTMLProps<'div'>, AutocompleteControlBaseProps {}

export const AutocompleteControl = forwardRef<HTMLDivElement, AutocompleteControlProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getControlProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

AutocompleteControl.displayName = 'AutocompleteControl'
