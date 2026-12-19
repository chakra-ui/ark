import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteLabelBaseProps extends PolymorphicProps<'label'> {}
export interface AutocompleteLabelProps extends HTMLProps<'label'>, AutocompleteLabelBaseProps {}

export const AutocompleteLabel = (props: AutocompleteLabelProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getLabelProps(), props)

  return <ark.label {...mergedProps} />
}
