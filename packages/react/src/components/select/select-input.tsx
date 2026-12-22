'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useSelectContext } from './use-select-context.ts'

export interface SelectInputBaseProps extends PolymorphicProps {}
export interface SelectInputProps extends HTMLProps<'input'>, SelectInputBaseProps {}

export const SelectInput = forwardRef<HTMLInputElement, SelectInputProps>((props, ref) => {
  const select = useSelectContext()
  const mergedProps = mergeProps(select.getInputProps(), props)

  return <ark.input {...mergedProps} ref={ref} />
})

SelectInput.displayName = 'SelectInput'
