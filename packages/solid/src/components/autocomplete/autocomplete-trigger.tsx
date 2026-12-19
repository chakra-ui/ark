import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteTriggerBaseProps extends PolymorphicProps<'button'> {}
export interface AutocompleteTriggerProps extends HTMLProps<'button'>, AutocompleteTriggerBaseProps {}

export const AutocompleteTrigger = (props: AutocompleteTriggerProps) => {
  const autocomplete = useAutocompleteContext()
  const mergedProps = mergeProps(() => autocomplete().getTriggerProps(), props)

  return <ark.button {...mergedProps} />
}
