'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxChipGroupBaseProps extends PolymorphicProps {}
export interface ComboboxChipGroupProps extends HTMLProps<'div'>, ComboboxChipGroupBaseProps {}

export const ComboboxChipGroup = forwardRef<HTMLDivElement, ComboboxChipGroupProps>((props, ref) => {
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(combobox.getChipGroupProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

ComboboxChipGroup.displayName = 'ComboboxChipGroup'
