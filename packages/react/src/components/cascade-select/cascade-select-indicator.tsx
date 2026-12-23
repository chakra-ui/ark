'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectIndicatorBaseProps extends PolymorphicProps {}
export interface CascadeSelectIndicatorProps extends HTMLProps<'span'>, CascadeSelectIndicatorBaseProps {}

export const CascadeSelectIndicator = forwardRef<HTMLSpanElement, CascadeSelectIndicatorProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(cascadeSelect.getIndicatorProps(), props)

  return <ark.span {...mergedProps} ref={ref} />
})

CascadeSelectIndicator.displayName = 'CascadeSelectIndicator'
