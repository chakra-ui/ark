'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useFieldContext } from '../field/use-field-context.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectHiddenInputBaseProps extends PolymorphicProps {}
export interface CascadeSelectHiddenInputProps extends HTMLProps<'input'>, CascadeSelectHiddenInputBaseProps {}

export const CascadeSelectHiddenInput = forwardRef<HTMLInputElement, CascadeSelectHiddenInputProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const field = useFieldContext()
  const mergedProps = mergeProps(cascadeSelect.getHiddenInputProps(), props)

  return <ark.input aria-describedby={field?.ariaDescribedby} {...mergedProps} ref={ref} />
})

CascadeSelectHiddenInput.displayName = 'CascadeSelectHiddenInput'
