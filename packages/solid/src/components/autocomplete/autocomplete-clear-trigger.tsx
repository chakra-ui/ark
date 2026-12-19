import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteClearTriggerBaseProps extends PolymorphicProps<'button'> {}
export interface AutocompleteClearTriggerProps extends HTMLProps<'button'>, AutocompleteClearTriggerBaseProps {}

export const AutocompleteClearTrigger = (props: AutocompleteClearTriggerProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getClearTriggerProps(), props)

  return <ark.button {...mergedProps} />
}
