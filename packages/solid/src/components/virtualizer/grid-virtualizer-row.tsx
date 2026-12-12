import { mergeProps } from '@zag-js/solid'
import type { VirtualRow } from '@zag-js/virtualizer'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useGridVirtualizerContext } from './use-grid-virtualizer-context.ts'
import { GridVirtualizerRowProvider } from './use-grid-virtualizer-row-context.ts'

interface RowProps {
  /**
   * The virtual row to render.
   */
  row: VirtualRow
}

export interface GridVirtualizerRowBaseProps extends RowProps, PolymorphicProps<'div'> {}
export interface GridVirtualizerRowProps extends Assign<HTMLProps<'div'>, GridVirtualizerRowBaseProps> {}

const splitRowProps = createSplitProps<RowProps>()

export const GridVirtualizerRow = (props: GridVirtualizerRowProps) => {
  const [rowProps, localProps] = splitRowProps(props, ['row'])
  const virtualizer = useGridVirtualizerContext()
  const mergedProps = mergeProps(() => virtualizer.getRowProps(rowProps.row), localProps)

  return (
    <GridVirtualizerRowProvider value={() => rowProps.row}>
      <ark.div {...mergedProps} />
    </GridVirtualizerRowProvider>
  )
}
