import type { RootState } from '@zag-js/combobox'
import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import type { CollectionItem } from '../collection/index.tsx'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseComboboxProps, useCombobox } from './use-combobox.ts'
import { ComboboxProvider } from './use-combobox-context.ts'

export interface ComboboxRootState extends RootState {}

export interface ComboboxRootBaseProps<T extends CollectionItem>
  extends UseComboboxProps<T>, UsePresenceProps, PolymorphicProps<'div', ComboboxRootState> {}

export interface ComboboxRootProps<T extends CollectionItem>
  extends Omit<HTMLProps<'div'>, 'onSelect'>, ComboboxRootBaseProps<T> {}

export const ComboboxRoot = <T extends CollectionItem>(props: ComboboxRootProps<T>) => {
  const [presenceProps, comboboxProps] = splitPresenceProps(props)
  const [useComboboxProps, localProps] = createSplitProps<UseComboboxProps<T>>()(comboboxProps, [
    'allowCustomValue',
    'autoFocus',
    'autoHighlight',
    'closeOnSelect',
    'collection',
    'defaultHighlightedValue',
    'defaultInputValue',
    'defaultOpen',
    'defaultValue',
    'disabled',
    'dismissable',
    'form',
    'highlightedValue',
    'highlightOnHover',
    'id',
    'ids',
    'inline',
    'inputValue',
    'invalid',
    'loading',
    'loopFocus',
    'maxSelected',
    'modal',
    'multiple',
    'name',
    'navigate',
    'onCreate',
    'onHighlightChange',
    'onInputValueChange',
    'onOpenChange',
    'onSelect',
    'onValueChange',
    'open',
    'openOnChange',
    'openOnClick',
    'openOnKeyPress',
    'pageSize',
    'placeholder',
    'popupType',
    'positioning',
    'readOnly',
    'required',
    'scrollToIndexFn',
    'selectionBehavior',
    'translations',
    'value',
  ])

  const api = useCombobox(useComboboxProps)
  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: api().open })))
  const mergedProps = mergeProps(() => api().getRootProps(), localProps)

  return (
    <ComboboxProvider value={api}>
      <PresenceProvider value={apiPresence}>
        <ark.div {...mergedProps} state={api().getRootState()} />
      </PresenceProvider>
    </ComboboxProvider>
  )
}

export type ComboboxRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
  ComboboxRootProps<T>,
  P
>

export type ComboboxRootComponent<P = {}> = <T extends CollectionItem>(
  props: ComboboxRootComponentProps<T, P>,
) => JSX.Element
