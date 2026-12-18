'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToastContext } from './use-toast-context.ts'

export interface ToastGhostBeforeBaseProps extends PolymorphicProps {}
export interface ToastGhostBeforeProps extends HTMLProps<'div'>, ToastGhostBeforeBaseProps {}

export const ToastGhostBefore = forwardRef<HTMLDivElement, ToastGhostBeforeProps>((props, ref) => {
  const toast = useToastContext()
  const mergedProps = mergeProps(toast.getGhostBeforeProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

ToastGhostBefore.displayName = 'ToastGhostBefore'
