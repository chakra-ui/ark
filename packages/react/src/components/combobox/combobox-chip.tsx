'use client'

import type { ChipProps, ChipState } from '@zag-js/combobox'
import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { ComboboxChipPropsProvider } from './use-combobox-chip-props-context.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxChipState extends ChipState {}

export interface ComboboxChipBaseProps extends ChipProps, PolymorphicProps<ComboboxChipState> {}
export interface ComboboxChipProps extends HTMLProps<'div'>, ComboboxChipBaseProps {}

const splitChipProps = createSplitProps<ChipProps>()

export const ComboboxChip = forwardRef<HTMLDivElement, ComboboxChipProps>((props, ref) => {
  const [chipProps, localProps] = splitChipProps(props, ['item'])
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(combobox.getChipProps(chipProps), localProps)

  return (
    <ComboboxChipPropsProvider value={chipProps}>
      <ark.div {...mergedProps} ref={ref} state={combobox.getChipState(chipProps)} />
    </ComboboxChipPropsProvider>
  )
})

ComboboxChip.displayName = 'ComboboxChip'
