'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteClearTriggerBaseProps extends PolymorphicProps {}
export interface AutocompleteClearTriggerProps extends HTMLProps<'button'>, AutocompleteClearTriggerBaseProps {}

export const AutocompleteClearTrigger = forwardRef<HTMLButtonElement, AutocompleteClearTriggerProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getClearTriggerProps(), props)

  return <ark.button {...mergedProps} ref={ref} />
})

AutocompleteClearTrigger.displayName = 'AutocompleteClearTrigger'
