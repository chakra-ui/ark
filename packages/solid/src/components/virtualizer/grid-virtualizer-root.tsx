import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { composeRefs } from '../../utils/compose-refs.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import type { UseGridVirtualizerReturn } from './use-grid-virtualizer.ts'
import { GridVirtualizerProvider } from './use-grid-virtualizer-context.ts'

interface RootProps {
  /**
   * The virtualizer instance returned by `useGridVirtualizer`.
   */
  value: UseGridVirtualizerReturn
}

export interface GridVirtualizerRootBaseProps extends RootProps, PolymorphicProps<'div'> {}
export interface GridVirtualizerRootProps extends Assign<HTMLProps<'div'>, GridVirtualizerRootBaseProps> {}

const splitRootProps = createSplitProps<RootProps>()

export const GridVirtualizerRoot = (props: GridVirtualizerRootProps) => {
  const [rootProps, localProps] = splitRootProps(props, ['value'])
  const mergedProps = mergeProps(() => rootProps.value.getRootProps(), localProps)

  return (
    <GridVirtualizerProvider value={rootProps.value}>
      <ark.div {...mergedProps} ref={composeRefs(rootProps.value.ref, localProps.ref)} />
    </GridVirtualizerProvider>
  )
}
