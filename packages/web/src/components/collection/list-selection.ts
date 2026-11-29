import { type CollectionItem, type ListCollection, Selection, type SelectionMode } from '@zag-js/collection'

export interface ListSelectionProps<T extends CollectionItem> {
  /**
   * The selection mode.
   */
  selectionMode?: SelectionMode
  /**
   * Whether the selection is deselectable.
   */
  deselectable?: boolean
  /**
   * The initial selected values.
   */
  initialSelectedValues?: string[]
  /**
   * Whether to reset the selection when the collection changes.
   */
  resetOnCollectionChange?: boolean
  /**
   * The collection to use.
   */
  collection: ListCollection<T>
}

export interface ListSelection<T extends CollectionItem = CollectionItem> {
  /**
   * The selected values as an array.
   */
  readonly selectedValues: string[]
  /**
   * Whether the selection is empty.
   */
  readonly isEmpty: boolean
  /**
   * The first selected value.
   */
  readonly firstSelectedValue: string | null
  /**
   * The last selected value.
   */
  readonly lastSelectedValue: string | null
  /**
   * The collection the selection reads from.
   */
  readonly collection: ListCollection<T>
  /**
   * Check if a value is selected.
   */
  isSelected: (value: string | null) => boolean
  /**
   * Check if a value can be selected.
   */
  canSelect: (value: string) => boolean
  /**
   * Select a value.
   */
  select: (value: string, forceToggle?: boolean) => void
  /**
   * Deselect a value.
   */
  deselect: (value: string) => void
  /**
   * Toggle selection of a value.
   */
  toggle: (value: string) => void
  /**
   * Replace the selection with a single value.
   */
  replace: (value: string | null) => void
  /**
   * Extend the selection from anchor to target.
   */
  extend: (anchorValue: string, targetValue: string) => void
  /**
   * Set the selected values.
   */
  setSelectedValues: (values: string[]) => void
  /**
   * Clear the selection.
   */
  clear: () => void
  /**
   * Clear all selections.
   */
  resetSelection: () => void
  /**
   * Returns true if all items from the collection are selected.
   */
  isAllSelected: () => boolean
  /**
   * Returns true if at least one item from the collection is selected.
   */
  isSomeSelected: () => boolean
  /**
   * Replaces the collection. Clears the selection when `resetOnCollectionChange` is set and the items changed.
   */
  setCollection: (collection: ListCollection<T>) => void
  /**
   * Calls the listener after each change, and returns a function that unsubscribes it
   */
  subscribe: (listener: (selection: ListSelection<T>) => void) => VoidFunction
}

export function createListSelection<T extends CollectionItem>(props: ListSelectionProps<T>): ListSelection<T> {
  const {
    selectionMode = 'single',
    deselectable = true,
    initialSelectedValues = [],
    resetOnCollectionChange = false,
  } = props

  let collection = props.collection
  const listeners = new Set<(selection: ListSelection<T>) => void>()

  const createSelection = (values: string[] = []) => {
    const next = new Selection(values)
    next.selectionMode = selectionMode
    next.deselectable = deselectable
    return next
  }

  let selection = createSelection(initialSelectedValues)

  const notify = () => {
    for (const listener of listeners) listener(api)
  }

  const commit = (next: Selection) => {
    const changed = !next.isEqual(selection)
    selection = next
    if (changed) notify()
  }

  const api: ListSelection<T> = {
    get selectedValues() {
      return Array.from(selection)
    },
    get isEmpty() {
      return selection.isEmpty()
    },
    get firstSelectedValue() {
      return selection.firstSelectedValue(collection)
    },
    get lastSelectedValue() {
      return selection.lastSelectedValue(collection)
    },
    get collection() {
      return collection
    },
    isSelected: (value) => selection.isSelected(value),
    canSelect: (value) => selection.canSelect(collection, value),
    isAllSelected: () => {
      const allValues = collection.getValues()
      return allValues.length > 0 && allValues.every((value) => selection.isSelected(value))
    },
    isSomeSelected: () => collection.getValues().some((value) => selection.isSelected(value)),
    select: (value, forceToggle) => commit(selection.select(collection, value, forceToggle)),
    deselect: (value) => commit(selection.deselect(value)),
    toggle: (value) => commit(selection.toggleSelection(collection, value)),
    replace: (value) => commit(selection.replaceSelection(collection, value)),
    extend: (anchorValue, targetValue) => commit(selection.extendSelection(collection, anchorValue, targetValue)),
    setSelectedValues: (values) => commit(selection.setSelection(values)),
    clear: () => commit(selection.clearSelection()),
    resetSelection: () => commit(createSelection()),
    setCollection: (next) => {
      const itemsChanged = next.toString() !== collection.toString()
      collection = next
      if (resetOnCollectionChange && itemsChanged) selection = createSelection()
      notify()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }

  return api
}
