'use client'

import { mergeProps } from '@zag-js/react'
import { type JSX, forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { type UseListboxProps, useListbox } from './use-listbox.ts'
import { ListboxProvider } from './use-listbox-context.ts'

export interface ListboxRootBaseProps<T extends CollectionItem> extends UseListboxProps<T>, PolymorphicProps {}
export interface ListboxRootProps<T extends CollectionItem> extends Assign<HTMLProps<'div'>, ListboxRootBaseProps<T>> {}

const ListboxImpl = <T extends CollectionItem>(props: ListboxRootProps<T>, ref: React.Ref<HTMLDivElement>) => {
  const [useListboxProps, localProps] = createSplitProps<UseListboxProps<T>>()(props, [
    'collection',
    'defaultHighlightedValue',
    'defaultValue',
    'deselectable',
    'disabled',
    'disallowSelectAll',
    'highlightedValue',
    'highlightOnHover',
    'id',
    'ids',
    'loopFocus',
    'onHighlightChange',
    'onSelect',
    'onValueChange',
    'orientation',
    'pageSize',
    'scrollToIndexFn',
    'selectionMode',
    'selectOnHighlight',
    'typeahead',
    'value',
    'virtualFocus',
  ])
  const listbox = useListbox(useListboxProps)
  const mergedProps = mergeProps(listbox.getRootProps(), localProps)

  return (
    <ListboxProvider value={listbox}>
      <ark.div {...mergedProps} ref={ref} />
    </ListboxProvider>
  )
}

export type ListboxRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
  ListboxRootProps<T>,
  P
> &
  React.RefAttributes<HTMLDivElement>

export type ListboxRootComponent<P = {}> = <T extends CollectionItem>(
  props: ListboxRootComponentProps<T, P>,
) => JSX.Element

export const ListboxRoot = forwardRef(ListboxImpl) as ListboxRootComponent
