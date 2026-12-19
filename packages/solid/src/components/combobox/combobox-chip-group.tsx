import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxChipGroupBaseProps extends PolymorphicProps<'div'> {}
export interface ComboboxChipGroupProps extends HTMLProps<'div'>, ComboboxChipGroupBaseProps {}

export const ComboboxChipGroup = (props: ComboboxChipGroupProps) => {
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(() => combobox().getChipGroupProps(), props)

  return <ark.div {...mergedProps} />
}
