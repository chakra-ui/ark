'use client'

import { mergeProps } from '@zag-js/react'
import type { SelectAllState } from '@zag-js/combobox'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxSelectAllState extends SelectAllState {}

export interface ComboboxSelectAllBaseProps extends PolymorphicProps<ComboboxSelectAllState> {}
export interface ComboboxSelectAllProps extends HTMLProps<'div'>, ComboboxSelectAllBaseProps {}

export const ComboboxSelectAll = forwardRef<HTMLDivElement, ComboboxSelectAllProps>((props, ref) => {
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(combobox.getSelectAllProps(), props)

  return <ark.div {...mergedProps} ref={ref} state={combobox.getSelectAllState()} />
})

ComboboxSelectAll.displayName = 'ComboboxSelectAll'
