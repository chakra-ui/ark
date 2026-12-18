import { mergeProps } from '@zag-js/solid'
import type { RootState } from '@zag-js/toast'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { ToastGhostAfter } from './toast-ghost-after.tsx'
import { ToastGhostBefore } from './toast-ghost-before.tsx'
import { useToastContext } from './use-toast-context.ts'

export interface ToastRootState extends RootState {}

export interface ToastRootBaseProps extends PolymorphicProps<'div', ToastRootState> {}
export interface ToastRootProps extends HTMLProps<'div'>, ToastRootBaseProps {}

export const ToastRoot = (props: ToastRootProps) => {
  const toast = useToastContext()
  const mergedProps = mergeProps(() => toast().getRootProps(), props)
  const composed = Boolean(props.asChild || props.render)

  return (
    <ark.div {...mergedProps} state={toast().getRootState()}>
      {composed ? (
        props.children
      ) : (
        <>
          <ToastGhostBefore />
          {props.children}
          <ToastGhostAfter />
        </>
      )}
    </ark.div>
  )
}
