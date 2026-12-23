'use client'

import { mergeProps } from '@zag-js/react'
import { type JSX, forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import { type UseCascadeSelectProps, useCascadeSelect } from './use-cascade-select.ts'
import { CascadeSelectProvider } from './use-cascade-select-context.ts'
import type { TreeNode as CascadeSelectNode } from '../collection/index.ts'
import type { RootState } from '@zag-js/cascade-select'

export interface CascadeSelectRootState extends RootState {}

export interface CascadeSelectRootBaseProps<T extends CascadeSelectNode>
  extends UseCascadeSelectProps<T>, UsePresenceProps, PolymorphicProps<CascadeSelectRootState> {}
export interface CascadeSelectRootProps<T extends CascadeSelectNode> extends Assign<
  HTMLProps<'div'>,
  CascadeSelectRootBaseProps<T>
> {}

const CascadeSelectImpl = <T extends CascadeSelectNode>(
  props: CascadeSelectRootProps<T>,
  ref: React.Ref<HTMLDivElement>,
) => {
  const [presenceProps, cascadeSelectProps] = splitPresenceProps(props)
  const [useCascadeSelectProps, localProps] = createSplitProps<UseCascadeSelectProps<T>>()(cascadeSelectProps, [
    'allowParentSelection',
    'closeOnSelect',
    'collection',
    'defaultHighlightedValue',
    'defaultOpen',
    'defaultValue',
    'disabled',
    'dismissable',
    'finalFocusEl',
    'form',
    'formatValue',
    'highlightTrigger',
    'highlightedValue',
    'id',
    'ids',
    'initialFocusEl',
    'invalid',
    'loopFocus',
    'multiple',
    'name',
    'onHighlightChange',
    'onOpenChange',
    'onValueChange',
    'open',
    'positioning',
    'readOnly',
    'required',
    'scrollToIndexFn',
    'value',
  ])
  const cascadeSelect = useCascadeSelect(useCascadeSelectProps)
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

export type CascadeSelectRootComponentProps<T extends CascadeSelectNode, P = {}> = Assign<
  CascadeSelectRootProps<T>,
  P
> &
  React.RefAttributes<HTMLDivElement>

export type CascadeSelectRootComponent<P = {}> = <T extends CascadeSelectNode>(
  props: CascadeSelectRootComponentProps<T, P>,
) => JSX.Element

export const CascadeSelectRoot = forwardRef(CascadeSelectImpl) as CascadeSelectRootComponent
