import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocIndicatorBaseProps extends PolymorphicProps<'li'> {}
export interface TocIndicatorProps extends HTMLProps<'li'>, TocIndicatorBaseProps {}

export const TocIndicator = (props: TocIndicatorProps) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(() => toc().getIndicatorProps(), props)
  return <ark.li {...mergedProps} />
}
