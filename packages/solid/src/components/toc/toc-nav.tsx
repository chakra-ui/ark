import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

interface PlacementProps {
  placement?: 'left' | 'right'
}

export interface TocNavBaseProps extends PolymorphicProps<'nav'>, PlacementProps {}
export interface TocNavProps extends HTMLProps<'nav'>, TocNavBaseProps {}

export const TocNav = (props: TocNavProps) => {
  const [placementProps, localProps] = createSplitProps<PlacementProps>()(props, ['placement'])
  const toc = useTocContext()
  const mergedProps = mergeProps(() => toc().getNavProps(), localProps)
  return <ark.nav {...mergedProps} data-placement={placementProps.placement} />
}
