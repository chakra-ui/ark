<script lang="ts" module>
  import type { Optional } from '$lib/types'
  import type { Snippet } from 'svelte'

  import type { Assign, HTMLProps, PolymorphicProps } from '$lib/types.js'
  import type { CollectionItem } from '../collection/index.js'
  import type { UseListboxProps } from './use-listbox.svelte.js'

  export interface ListboxRootBaseProps<T extends CollectionItem>
    extends Optional<UseListboxProps<T>, 'id'>, PolymorphicProps<'div'> {}
  export interface ListboxRootProps<T extends CollectionItem> extends Assign<
    HTMLProps<'div'>,
    ListboxRootBaseProps<T>
  > {}

  export type ListboxRootComponentProps<T extends CollectionItem = CollectionItem, P = {}> = Assign<
    ListboxRootProps<T>,
    P
  >

  export type ListboxRootComponent<P = {}> = <T extends CollectionItem>(
    props: ListboxRootComponentProps<T, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CollectionItem">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.js'
  import { ListboxProvider } from './use-listbox-context.js'
  import { useListbox } from './use-listbox.svelte.js'
  import { createSplitProps } from '$lib/utils/create-split-props.js'

  let { highlightedValue = $bindable(), value = $bindable(), ...props }: ListboxRootProps<T> = $props()
  const providedId = $props.id()

  const [listboxProps, localProps] = $derived(
    createSplitProps<Optional<UseListboxProps<T>, 'id'>>()(props, [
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
    ]),
  )

  const resolvedProps = $derived<UseListboxProps<T>>({
    ...listboxProps,
    id: listboxProps.id ?? providedId,
    highlightedValue,
    onHighlightChange(details) {
      listboxProps.onHighlightChange?.(details)
      if (highlightedValue !== undefined) highlightedValue = details.highlightedValue
    },
    value,
    onValueChange(details) {
      listboxProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const listbox = useListbox(() => resolvedProps)
  const mergedProps = $derived(mergeProps(listbox().getRootProps(), localProps))

  ListboxProvider(listbox)
</script>

<Ark as="div" {...mergedProps} />
