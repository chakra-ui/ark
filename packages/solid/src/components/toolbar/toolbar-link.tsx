import { mergeProps } from '@zag-js/solid'
import type { LinkProps } from '@zag-js/toolbar'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarLinkBaseProps extends LinkProps, PolymorphicProps<'a'> {}
export interface ToolbarLinkProps extends Assign<HTMLProps<'a'>, ToolbarLinkBaseProps> {}

export const ToolbarLink = (props: ToolbarLinkProps) => {
  const [linkProps, restProps] = createSplitProps<LinkProps>()(props, ['value'])
  const api = useToolbarContext()
  const mergedProps = mergeProps(() => api().getLinkProps(linkProps), restProps)

  return <ark.a {...mergedProps} />
}
