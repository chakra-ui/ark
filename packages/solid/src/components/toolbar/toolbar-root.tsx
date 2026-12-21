import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UseToolbarProps, useToolbar } from './use-toolbar.ts'
import { ToolbarProvider } from './use-toolbar-context.ts'

export interface ToolbarRootBaseProps extends UseToolbarProps, PolymorphicProps<'div'> {}
export interface ToolbarRootProps extends HTMLProps<'div'>, ToolbarRootBaseProps {}

export const ToolbarRoot = (props: ToolbarRootProps) => {
  const [useToolbarProps, restProps] = createSplitProps<UseToolbarProps>()(props, [
    'disabled',
    'id',
    'ids',
    'loopFocus',
    'orientation',
  ])

  const api = useToolbar(useToolbarProps)
  const mergedProps = mergeProps(() => api().getRootProps(), restProps)

  return (
    <ToolbarProvider value={api}>
      <ark.div {...mergedProps} />
    </ToolbarProvider>
  )
}
