'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteLabelBaseProps extends PolymorphicProps {}
export interface AutocompleteLabelProps extends HTMLProps<'label'>, AutocompleteLabelBaseProps {}

export const AutocompleteLabel = forwardRef<HTMLLabelElement, AutocompleteLabelProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getLabelProps(), props)

  return <ark.label {...mergedProps} ref={ref} />
})

AutocompleteLabel.displayName = 'AutocompleteLabel'
