import type { SelectAllState } from '@zag-js/combobox'
import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxSelectAllState extends SelectAllState {}

export interface ComboboxSelectAllBaseProps extends PolymorphicProps<'div', ComboboxSelectAllState> {}
export interface ComboboxSelectAllProps extends HTMLProps<'div'>, ComboboxSelectAllBaseProps {}

export const ComboboxSelectAll = (props: ComboboxSelectAllProps) => {
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(() => combobox().getSelectAllProps(), props)

  return <ark.div {...mergedProps} state={combobox().getSelectAllState()} />
}
