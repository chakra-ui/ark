import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteControlBaseProps extends PolymorphicProps<'div'> {}
export interface AutocompleteControlProps extends HTMLProps<'div'>, AutocompleteControlBaseProps {}

export const AutocompleteControl = (props: AutocompleteControlProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getControlProps(), props)

  return <ark.div {...mergedProps} />
}
