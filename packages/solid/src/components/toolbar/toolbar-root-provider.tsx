import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import type { UseToolbarReturn } from './use-toolbar.ts'
import { ToolbarProvider } from './use-toolbar-context.ts'

interface RootProviderProps {
  value: UseToolbarReturn
}

export interface ToolbarRootProviderBaseProps extends PolymorphicProps<'div'> {}
export interface ToolbarRootProviderProps extends HTMLProps<'div'>, RootProviderProps, ToolbarRootProviderBaseProps {}

export const ToolbarRootProvider = (props: ToolbarRootProviderProps) => {
  const [{ value: toolbar }, localProps] = createSplitProps<RootProviderProps>()(props, ['value'])
  const mergedProps = mergeProps(() => toolbar().getRootProps(), localProps)

  return (
    <ToolbarProvider value={toolbar}>
      <ark.div {...mergedProps} />
    </ToolbarProvider>
  )
}
