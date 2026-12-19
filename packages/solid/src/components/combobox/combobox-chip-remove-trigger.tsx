import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useComboboxChipPropsContext } from './use-combobox-chip-props-context.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxChipRemoveTriggerBaseProps extends PolymorphicProps<'button'> {}
export interface ComboboxChipRemoveTriggerProps extends HTMLProps<'button'>, ComboboxChipRemoveTriggerBaseProps {}

export const ComboboxChipRemoveTrigger = (props: ComboboxChipRemoveTriggerProps) => {
  const combobox = useComboboxContext()
  const chipProps = useComboboxChipPropsContext()
  const mergedProps = mergeProps(() => combobox().getChipRemoveTriggerProps(chipProps), props)

  return <ark.button {...mergedProps} />
}
