import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToastContext } from './use-toast-context.ts'

export interface ToastGhostBeforeBaseProps extends PolymorphicProps<'div'> {}
export interface ToastGhostBeforeProps extends HTMLProps<'div'>, ToastGhostBeforeBaseProps {}

export const ToastGhostBefore = (props: ToastGhostBeforeProps) => {
  const toast = useToastContext()
  const mergedProps = mergeProps(() => toast().getGhostBeforeProps(), props)

  return <ark.div {...mergedProps} />
}
