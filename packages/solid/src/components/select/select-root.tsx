import type { RootState } from '@zag-js/select'
import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.tsx'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseSelectProps, useSelect } from './use-select.ts'
import { SelectProvider } from './use-select-context.ts'

export interface SelectRootState extends RootState {}

export interface SelectRootBaseProps<T extends CollectionItem>
  extends UseSelectProps<T>, UsePresenceProps, PolymorphicProps<'div', SelectRootState> {}
export interface SelectRootProps<T extends CollectionItem> extends Assign<HTMLProps<'div'>, SelectRootBaseProps<T>> {}

export const SelectRoot = <T extends CollectionItem>(props: SelectRootProps<T>) => {
  const [presenceProps, selectProps] = splitPresenceProps(props)
  const [useSelectProps, localProps] = createSplitProps<UseSelectProps<T>>()(selectProps, [
    'alignItemWithTrigger',
    'autoComplete',
    'closeOnSelect',
    'collection',
    'defaultHighlightedValue',
    'defaultOpen',
    'defaultValue',
    'deselectable',
    'disabled',
    'dismissable',
    'finalFocusEl',
    'form',
    'highlightedValue',
    'highlightOnHover',
    'id',
    'ids',
    'initialFocusEl',
    'invalid',
    'loopFocus',
    'maxSelected',
    'modal',
    'multiple',
    'name',
    'onHighlightChange',
    'onOpenChange',
    'onSelect',
    'onValueChange',
    'open',
    'pageSize',
    'popupType',
    'positioning',
    'readOnly',
    'required',
    'scrollToIndexFn',
    'translations',
    'value',
    'virtualFocus',
  ])

  const select = useSelect(useSelectProps)
  const presenceApi = usePresence(mergeProps(() => ({ present: select().open }), presenceProps))
  const mergedProps = mergeProps(() => select().getRootProps(), localProps)

  return (
    <SelectProvider value={select}>
      <PresenceProvider value={presenceApi}>
        <ark.div {...mergedProps} state={select().getRootState()} />
      </PresenceProvider>
    </SelectProvider>
  )
}

export type SelectRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<SelectRootProps<T>, P>

export type SelectRootComponent<P = {}> = <T extends CollectionItem>(
  props: SelectRootComponentProps<T, P>,
) => JSX.Element
