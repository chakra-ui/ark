'use client'

import { mergeProps } from '@zag-js/react'
import type { SelectAllState } from '@zag-js/listbox'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useListboxContext } from './use-listbox-context.ts'

export interface ListboxSelectAllState extends SelectAllState {}

export interface ListboxSelectAllBaseProps extends PolymorphicProps<ListboxSelectAllState> {}
export interface ListboxSelectAllProps extends HTMLProps<'div'>, ListboxSelectAllBaseProps {}

export const ListboxSelectAll = forwardRef<HTMLDivElement, ListboxSelectAllProps>((props, ref) => {
  const listbox = useListboxContext()
  const mergedProps = mergeProps(listbox.getSelectAllProps(), props)

  return <ark.div {...mergedProps} ref={ref} state={listbox.getSelectAllState()} />
})

ListboxSelectAll.displayName = 'ListboxSelectAll'
