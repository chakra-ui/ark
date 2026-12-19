import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteListBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompleteListProps extends HTMLProps<'div'>, AutocompleteListBaseProps {}

export const AutocompleteList = (props: AutocompleteListProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getListProps(), props)

  return <ark.div {...mergedProps} />
}
