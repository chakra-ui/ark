'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useSegmentGroupContext } from './use-segment-group-context.ts'

export interface SegmentGroupHiddenInputBaseProps extends PolymorphicProps {}
export interface SegmentGroupHiddenInputProps extends HTMLProps<'input'>, SegmentGroupHiddenInputBaseProps {}

export const SegmentGroupHiddenInput = forwardRef<HTMLInputElement, SegmentGroupHiddenInputProps>((props, ref) => {
  const segmentGroup = useSegmentGroupContext()
  const mergedProps = mergeProps(segmentGroup.getHiddenInputProps(), props)

  return <ark.input {...mergedProps} ref={ref} />
})

SegmentGroupHiddenInput.displayName = 'SegmentGroupHiddenInput'
