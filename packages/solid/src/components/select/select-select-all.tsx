import type { SelectAllState } from '@zag-js/select'
import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSelectContext } from './use-select-context.ts'

export interface SelectSelectAllState extends SelectAllState {}

export interface SelectSelectAllBaseProps extends PolymorphicProps<'div', SelectSelectAllState> {}
export interface SelectSelectAllProps extends HTMLProps<'div'>, SelectSelectAllBaseProps {}

export const SelectSelectAll = (props: SelectSelectAllProps) => {
  const select = useSelectContext()
  const mergedProps = mergeProps(() => select().getSelectAllProps(), props)

  return <ark.div {...mergedProps} state={select().getSelectAllState()} />
}
