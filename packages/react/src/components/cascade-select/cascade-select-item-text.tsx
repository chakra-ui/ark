'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { useCascadeSelectItemPropsContext } from './use-cascade-select-item-props-context.ts'

export interface CascadeSelectItemTextBaseProps extends PolymorphicProps {}
export interface CascadeSelectItemTextProps extends HTMLProps<'span'>, CascadeSelectItemTextBaseProps {}

export const CascadeSelectItemText = forwardRef<HTMLSpanElement, CascadeSelectItemTextProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const itemProps = useCascadeSelectItemPropsContext()
  const mergedProps = mergeProps(cascadeSelect.getItemTextProps(itemProps), props)

  return <ark.span {...mergedProps} ref={ref} />
})

CascadeSelectItemText.displayName = 'CascadeSelectItemText'
