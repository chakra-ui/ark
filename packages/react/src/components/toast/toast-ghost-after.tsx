'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToastContext } from './use-toast-context.ts'

export interface ToastGhostAfterBaseProps extends PolymorphicProps {}
export interface ToastGhostAfterProps extends HTMLProps<'div'>, ToastGhostAfterBaseProps {}

export const ToastGhostAfter = forwardRef<HTMLDivElement, ToastGhostAfterProps>((props, ref) => {
  const toast = useToastContext()
  const mergedProps = mergeProps(toast.getGhostAfterProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

ToastGhostAfter.displayName = 'ToastGhostAfter'
