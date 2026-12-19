'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteSeparatorBaseProps extends PolymorphicProps {}
export interface AutocompleteSeparatorProps extends HTMLProps<'hr'>, AutocompleteSeparatorBaseProps {}

export const AutocompleteSeparator = forwardRef<HTMLHRElement, AutocompleteSeparatorProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getSeparatorProps(), props)

  return <ark.hr {...mergedProps} ref={ref} />
})

AutocompleteSeparator.displayName = 'AutocompleteSeparator'
