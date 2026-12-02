import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useTocContext } from './use-toc-context.ts'

export interface TocIndicatorBaseProps extends PolymorphicProps {}
export interface TocIndicatorProps extends HTMLProps<'li'>, TocIndicatorBaseProps {}

export const TocIndicator = forwardRef<HTMLLIElement, TocIndicatorProps>((props, ref) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(toc.getIndicatorProps(), props)

  return <ark.li {...mergedProps} ref={ref} />
})

TocIndicator.displayName = 'TocIndicator'
