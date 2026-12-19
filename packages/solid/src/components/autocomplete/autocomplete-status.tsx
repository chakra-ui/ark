import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { autocompleteAnatomy } from './autocomplete.anatomy.ts'

const parts = autocompleteAnatomy.build()

export interface AutocompleteStatusBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompleteStatusProps extends HTMLProps<'div'>, AutocompleteStatusBaseProps {}

export const AutocompleteStatus = (props: AutocompleteStatusProps) => (
  <ark.div {...parts.status.attrs('')} role="status" aria-live="polite" aria-atomic="true" {...props} />
)
