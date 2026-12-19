import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteEmptyBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompleteEmptyProps extends HTMLProps<'div'>, AutocompleteEmptyBaseProps {}

export const AutocompleteEmpty = (props: AutocompleteEmptyProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getEmptyProps(), props)

  return <ark.div {...mergedProps} />
}
