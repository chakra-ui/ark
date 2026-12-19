'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useComboboxChipPropsContext } from './use-combobox-chip-props-context.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxChipRemoveTriggerBaseProps extends PolymorphicProps {}
export interface ComboboxChipRemoveTriggerProps extends HTMLProps<'button'>, ComboboxChipRemoveTriggerBaseProps {}

export const ComboboxChipRemoveTrigger = forwardRef<HTMLButtonElement, ComboboxChipRemoveTriggerProps>((props, ref) => {
  const combobox = useComboboxContext()
  const chipProps = useComboboxChipPropsContext()
  const mergedProps = mergeProps(combobox.getChipRemoveTriggerProps(chipProps), props)

  return <ark.button {...mergedProps} ref={ref} />
})

ComboboxChipRemoveTrigger.displayName = 'ComboboxChipRemoveTrigger'
