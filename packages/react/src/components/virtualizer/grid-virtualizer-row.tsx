'use client'

import { mergeProps } from '@zag-js/react'
import type { VirtualRow } from '@zag-js/virtualizer'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useGridVirtualizerContext } from './use-grid-virtualizer-context.ts'
import { GridVirtualizerRowProvider } from './use-grid-virtualizer-row-context.ts'

interface RowProps {
  /**
   * The virtual row to render.
   */
  row: VirtualRow
}

export interface GridVirtualizerRowBaseProps extends RowProps, PolymorphicProps {}

export interface GridVirtualizerRowProps extends HTMLProps<'div'>, GridVirtualizerRowBaseProps {}

const splitRowProps = createSplitProps<RowProps>()

export const GridVirtualizerRow = forwardRef<HTMLDivElement, GridVirtualizerRowProps>((props, ref) => {
  const [{ row }, localProps] = splitRowProps(props, ['row'])
  const virtualizer = useGridVirtualizerContext()
  const mergedProps = mergeProps(virtualizer.getRowProps(row), localProps)

  return (
    <GridVirtualizerRowProvider value={row}>
      <ark.div {...mergedProps} ref={ref} />
    </GridVirtualizerRowProvider>
  )
})

GridVirtualizerRow.displayName = 'GridVirtualizerRow'
