'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useFieldContext } from '../field/index.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteInputBaseProps extends PolymorphicProps {}
export interface AutocompleteInputProps extends HTMLProps<'input'>, AutocompleteInputBaseProps {}

export const AutocompleteInput = forwardRef<HTMLInputElement, AutocompleteInputProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getInputProps(), props)
  const field = useFieldContext()

  return <ark.input aria-describedby={field?.ariaDescribedby} {...mergedProps} ref={ref} />
})

AutocompleteInput.displayName = 'AutocompleteInput'
