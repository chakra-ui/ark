'use client'

import { mergeProps } from '@zag-js/react'
import type { LinkProps } from '@zag-js/toolbar'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarLinkBaseProps extends LinkProps, PolymorphicProps {}
export interface ToolbarLinkProps extends Assign<HTMLProps<'a'>, ToolbarLinkBaseProps> {}

const splitLinkProps = createSplitProps<LinkProps>()

export const ToolbarLink = forwardRef<HTMLAnchorElement, ToolbarLinkProps>((props, ref) => {
  const [linkProps, localProps] = splitLinkProps(props, ['value'])
  const toolbar = useToolbarContext()
  const mergedProps = mergeProps(toolbar.getLinkProps(linkProps), localProps)

  return <ark.a {...mergedProps} ref={ref} />
})

ToolbarLink.displayName = 'ToolbarLink'
