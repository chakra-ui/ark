import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarSeparatorBaseProps extends PolymorphicProps<'div'> {}
export interface ToolbarSeparatorProps extends HTMLProps<'div'>, ToolbarSeparatorBaseProps {}

export const ToolbarSeparator = (props: ToolbarSeparatorProps) => {
  const api = useToolbarContext()
  const mergedProps = mergeProps(() => api().getSeparatorProps(), props)

  return <ark.div {...mergedProps} />
}
