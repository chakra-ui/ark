'use client'

import { mergeProps } from '@zag-js/react'
import type { SelectAllState } from '@zag-js/select'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useSelectContext } from './use-select-context.ts'

export interface SelectSelectAllState extends SelectAllState {}

export interface SelectSelectAllBaseProps extends PolymorphicProps<SelectSelectAllState> {}
export interface SelectSelectAllProps extends HTMLProps<'div'>, SelectSelectAllBaseProps {}

export const SelectSelectAll = forwardRef<HTMLDivElement, SelectSelectAllProps>((props, ref) => {
  const select = useSelectContext()
  const mergedProps = mergeProps(select.getSelectAllProps(), props)

  return <ark.div {...mergedProps} ref={ref} state={select.getSelectAllState()} />
})

SelectSelectAll.displayName = 'SelectSelectAll'
