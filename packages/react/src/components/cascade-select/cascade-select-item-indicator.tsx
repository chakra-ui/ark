'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useCascadeSelectItemPropsContext } from './use-cascade-select-item-props-context.ts'

export interface CascadeSelectItemIndicatorBaseProps extends PolymorphicProps {}
export interface CascadeSelectItemIndicatorProps extends HTMLProps<'span'>, CascadeSelectItemIndicatorBaseProps {}

export const CascadeSelectItemIndicator = forwardRef<HTMLSpanElement, CascadeSelectItemIndicatorProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const itemProps = useCascadeSelectItemPropsContext()
  const mergedProps = mergeProps(cascadeSelect.getItemIndicatorProps(itemProps), props)

  return <ark.span {...mergedProps} ref={ref} />
})

CascadeSelectItemIndicator.displayName = 'CascadeSelectItemIndicator'
