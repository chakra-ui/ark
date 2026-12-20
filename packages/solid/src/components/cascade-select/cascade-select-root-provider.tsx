import type { RootState } from '@zag-js/cascade-select'
import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { TreeNode } from '../collection/index.tsx'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import type { UseCascadeSelectReturn } from './use-cascade-select.ts'
import { CascadeSelectProvider } from './use-cascade-select-context.ts'

interface RootProviderProps<T extends TreeNode> {
  value: UseCascadeSelectReturn<T>
}

export interface CascadeSelectRootProviderState extends RootState {}

export interface CascadeSelectRootProviderBaseProps<T extends TreeNode>
  extends RootProviderProps<T>, UsePresenceProps, PolymorphicProps<'div', CascadeSelectRootProviderState> {}
export interface CascadeSelectRootProviderProps<T extends TreeNode> extends Assign<
  HTMLProps<'div'>,
  CascadeSelectRootProviderBaseProps<T>
> {}

export const CascadeSelectRootProvider = <T extends TreeNode>(props: CascadeSelectRootProviderProps<T>) => {
  const [presenceProps, cascadeSelectProps] = splitPresenceProps(props)
  const [{ value: cascadeSelect }, localProps] = createSplitProps<RootProviderProps<T>>()(cascadeSelectProps, ['value'])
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

export type CascadeSelectRootProviderComponent<P = {}> = <T extends TreeNode>(
  props: Assign<CascadeSelectRootProviderProps<T>, P>,
) => JSX.Element
