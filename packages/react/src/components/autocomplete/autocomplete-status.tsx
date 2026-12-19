'use client'

import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { autocompleteAnatomy } from './autocomplete.anatomy.ts'

const parts = autocompleteAnatomy.build()

export interface AutocompleteStatusBaseProps extends PolymorphicProps {}
export interface AutocompleteStatusProps extends HTMLProps<'div'>, AutocompleteStatusBaseProps {}

export const AutocompleteStatus = forwardRef<HTMLDivElement, AutocompleteStatusProps>((props, ref) => (
  <ark.div {...parts.status.attrs('')} role="status" aria-live="polite" aria-atomic="true" {...props} ref={ref} />
))

AutocompleteStatus.displayName = 'AutocompleteStatus'
