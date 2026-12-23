import type { RootState } from '@zag-js/cascade-select'
import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { TreeNode as CascadeSelectNode } from '../collection/index.tsx'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseCascadeSelectProps, useCascadeSelect } from './use-cascade-select.ts'
import { CascadeSelectProvider } from './use-cascade-select-context.ts'

export interface CascadeSelectRootState extends RootState {}

export interface CascadeSelectRootBaseProps<T extends CascadeSelectNode>
  extends UseCascadeSelectProps<T>, UsePresenceProps, PolymorphicProps<'div', CascadeSelectRootState> {}
export interface CascadeSelectRootProps<T extends CascadeSelectNode> extends Assign<
  HTMLProps<'div'>,
  CascadeSelectRootBaseProps<T>
> {}

export type CascadeSelectRootComponentProps<T extends CascadeSelectNode = CascadeSelectNode, P = {}> = Assign<
  CascadeSelectRootProps<T>,
  P
>

export type CascadeSelectRootComponent<P = {}> = <T extends CascadeSelectNode>(
  props: CascadeSelectRootComponentProps<T, P>,
) => JSX.Element

export const CascadeSelectRoot = <T extends CascadeSelectNode>(props: CascadeSelectRootProps<T>) => {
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
  const presenceApi = usePresence(mergeProps(() => ({ present: cascadeSelect().open }), presenceProps))
  const mergedProps = mergeProps(() => cascadeSelect().getRootProps(), localProps)

  return (
    <CascadeSelectProvider value={cascadeSelect}>
      <PresenceProvider value={presenceApi}>
        <ark.div {...mergedProps} state={cascadeSelect().getRootState()} />
      </PresenceProvider>
    </CascadeSelectProvider>
  )
}
