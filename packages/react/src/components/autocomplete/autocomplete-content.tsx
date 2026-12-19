'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { useComposedRefs } from '../../utils/compose-refs.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceGate } from '../presence/presence-gate.tsx'
import { usePresenceContext } from '../presence/index.ts'
import { useAutocompleteContext } from './use-autocomplete-context.ts'
import type { ContentState } from '@zag-js/autocomplete'

export interface AutocompleteContentState extends ContentState {}

export interface AutocompleteContentBaseProps extends PolymorphicProps<AutocompleteContentState> {}
export interface AutocompleteContentProps extends HTMLProps<'div'>, AutocompleteContentBaseProps {}

export const AutocompleteContent = forwardRef<HTMLDivElement, AutocompleteContentProps>((props, ref) => {
  const autocomplete = useAutocompleteContext()
  const presence = usePresenceContext()
  const mergedProps = mergeProps(autocomplete.getContentProps(), presence.getPresenceProps(), props)
  const composedRefs = useComposedRefs(presence.ref, ref)

  return (
    <PresenceGate presence={presence}>
      <ark.div {...mergedProps} ref={composedRefs} state={autocomplete.getContentState()} />
    </PresenceGate>
  )
})

AutocompleteContent.displayName = 'AutocompleteContent'
