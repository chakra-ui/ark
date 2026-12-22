'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useSelectContext } from './use-select-context.ts'

export interface SelectEmptyBaseProps extends PolymorphicProps {}
export interface SelectEmptyProps extends HTMLProps<'div'>, SelectEmptyBaseProps {}

export const SelectEmpty = forwardRef<HTMLDivElement, SelectEmptyProps>((props, ref) => {
  const { children, ...rest } = props
  const select = useSelectContext()
  const mergedProps = mergeProps(select.getEmptyProps(), rest)

  // the element stays mounted so the live region is already known to screen
  // readers when the message appears; only the children are conditional
  return (
    <ark.div {...mergedProps} ref={ref}>
      {select.collection.size === 0 ? children : null}
    </ark.div>
  )
})

SelectEmpty.displayName = 'SelectEmpty'
