import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToastContext } from './use-toast-context.ts'

export interface ToastGhostAfterBaseProps extends PolymorphicProps<'div'> {}
export interface ToastGhostAfterProps extends HTMLProps<'div'>, ToastGhostAfterBaseProps {}

export const ToastGhostAfter = (props: ToastGhostAfterProps) => {
  const toast = useToastContext()
  const mergedProps = mergeProps(() => toast().getGhostAfterProps(), props)

  return <ark.div {...mergedProps} />
}
