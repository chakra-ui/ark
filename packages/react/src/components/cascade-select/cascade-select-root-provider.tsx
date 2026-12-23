'use client'

import { mergeProps } from '@zag-js/react'
import { type JSX, forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { TreeNode } from '../collection/index.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import type { UseCascadeSelectReturn } from './use-cascade-select.ts'
import { CascadeSelectProvider } from './use-cascade-select-context.ts'
import type { RootState } from '@zag-js/cascade-select'

interface RootProviderProps<T extends TreeNode> {
  value: UseCascadeSelectReturn<T>
}

export interface CascadeSelectRootProviderState extends RootState {}

export interface CascadeSelectRootProviderBaseProps<T extends TreeNode>
  extends RootProviderProps<T>, UsePresenceProps, PolymorphicProps<CascadeSelectRootProviderState> {}
export interface CascadeSelectRootProviderProps<T extends TreeNode> extends Assign<
  HTMLProps<'div'>,
  CascadeSelectRootProviderBaseProps<T>
> {}

const CascadeSelectRootProviderImpl = <T extends TreeNode>(
  props: CascadeSelectRootProviderProps<T>,
  ref: React.Ref<HTMLDivElement>,
) => {
  const [presenceProps, cascadeSelectProps] = splitPresenceProps(props)
  const [{ value: cascadeSelect }, localProps] = createSplitProps<RootProviderProps<T>>()(cascadeSelectProps, ['value'])
  const presence = usePresence(mergeProps({ present: cascadeSelect.open }, presenceProps))
  const mergedProps = mergeProps(cascadeSelect.getRootProps(), localProps)

  return (
    <CascadeSelectProvider value={cascadeSelect}>
      <PresenceProvider value={presence}>
        <ark.div {...mergedProps} ref={ref} state={cascadeSelect.getRootState()} />
      </PresenceProvider>
    </CascadeSelectProvider>
  )
}

export type CascadeSelectRootProviderComponent<P = {}> = <T extends TreeNode>(
  props: Assign<CascadeSelectRootProviderProps<T>, P> & React.RefAttributes<HTMLDivElement>,
) => JSX.Element

export const CascadeSelectRootProvider = forwardRef(CascadeSelectRootProviderImpl) as CascadeSelectRootProviderComponent
