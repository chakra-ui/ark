'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxHiddenInputBaseProps extends PolymorphicProps {}
export interface ComboboxHiddenInputProps extends HTMLProps<'input'>, ComboboxHiddenInputBaseProps {}

export const ComboboxHiddenInput = forwardRef<HTMLInputElement, ComboboxHiddenInputProps>((props, ref) => {
  const combobox = useComboboxContext()

  return (
    <>
      <ark.input {...mergeProps(combobox.getHiddenInputProps(), props)} ref={ref} />
      {combobox.multiple &&
        combobox.value.map((value) => (
          <ark.input key={value} {...mergeProps(combobox.getHiddenInputProps({ value }), props)} />
        ))}
    </>
  )
})

ComboboxHiddenInput.displayName = 'ComboboxHiddenInput'
