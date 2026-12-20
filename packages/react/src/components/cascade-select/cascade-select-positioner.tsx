'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { usePresenceContext } from '../presence/index.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectPositionerBaseProps extends PolymorphicProps {}
export interface CascadeSelectPositionerProps extends HTMLProps<'div'>, CascadeSelectPositionerBaseProps {}

export const CascadeSelectPositioner = forwardRef<HTMLDivElement, CascadeSelectPositionerProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(cascadeSelect.getPositionerProps(), props)
  const presence = usePresenceContext()

  if (presence.unmounted) {
    return null
  }

  return <ark.div {...mergedProps} ref={ref} />
})

CascadeSelectPositioner.displayName = 'CascadeSelectPositioner'
