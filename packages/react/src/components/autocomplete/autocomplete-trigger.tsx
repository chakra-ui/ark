'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteTriggerBaseProps extends PolymorphicProps {}
export interface AutocompleteTriggerProps extends HTMLProps<'button'>, AutocompleteTriggerBaseProps {}

export const AutocompleteTrigger = forwardRef<HTMLButtonElement, AutocompleteTriggerProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(autocomplete.getTriggerProps(), props)

  return <ark.button {...mergedProps} ref={ref} />
})

AutocompleteTrigger.displayName = 'AutocompleteTrigger'
