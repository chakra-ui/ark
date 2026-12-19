'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompletePositionerBaseProps extends PolymorphicProps {}
export interface AutocompletePositionerProps extends HTMLProps<'div'>, AutocompletePositionerBaseProps {}

export const AutocompletePositioner = forwardRef<HTMLDivElement, AutocompletePositionerProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(autocomplete.getPositionerProps(), props)

  if (presence.unmounted) {
    return null
  }

  return <ark.div {...mergedProps} ref={ref} />
})

AutocompletePositioner.displayName = 'AutocompletePositioner'
