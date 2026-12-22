import type { SelectAllState } from '@zag-js/listbox'
import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useListboxContext } from './use-listbox-context.ts'

export interface ListboxSelectAllState extends SelectAllState {}

export interface ListboxSelectAllBaseProps extends PolymorphicProps<'div', ListboxSelectAllState> {}
export interface ListboxSelectAllProps extends HTMLProps<'div'>, ListboxSelectAllBaseProps {}

export const ListboxSelectAll = (props: ListboxSelectAllProps) => {
  const listbox = useListboxContext()
  const mergedProps = mergeProps(() => listbox().getSelectAllProps(), props)

  return <ark.div {...mergedProps} state={listbox().getSelectAllState()} />
}
