---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Virtualizer**: Rename `estimatedSize` to `estimatedItemSize`. It also takes a number, which is refined with the
  average measured size.

  ```diff
  - useListVirtualizer({ count, estimatedSize: () => 48 })
  + useListVirtualizer({ count, estimatedItemSize: 48 })
  ```

- **Virtualizer**: Measure rendered items and grid rows automatically. The `measure` prop on `ListVirtualizer.Item`,
  `WindowVirtualizer.Item` and `GridVirtualizer.Row` is removed. Set `itemSize` when every item has the same size, so
  items aren't measured.

  ```diff
  - useListVirtualizer({ count, estimatedSize: () => 48 })
  + useListVirtualizer({ count, itemSize: 48 })

  - useListVirtualizer({ count, estimatedSize: () => 64 })
  - <ListVirtualizer.Item item={item} measure>
  + useListVirtualizer({ count, estimatedItemSize: 64 })
  + <ListVirtualizer.Item item={item}>
  ```

- **Virtualizer**: Remove the virtualizer's style, ARIA and measurement helpers (`getContainerStyle`,
  `getContainerAriaAttrs`, `getContentStyle`, `getItemStyle`, `getItemAriaAttrs`, `getRowStyle`, `getCellStyleInRow`,
  `getScrollHandler`, `item.measureElement`, `row.measureRow` and the rest). Use the prop getters `getRootProps`,
  `getContentProps`, `getItemProps`, `getRowProps` and `getCellProps`. The parts use them, so this only affects code
  that calls the virtualizer directly.

- **Virtualizer**: `scrollToIndex` and the grid's scroll methods default to `align: "auto"`, scrolling only when the
  item isn't fully visible.

- **Virtualizer**: Add the new zag options, such as `itemSize`, `stickToEnd`, `onEndReached`, `retainedIndexes` and
  `aria`, and the `scrollToEnd()`, `getItemMetrics()` and `remeasure()` methods.

- **Virtualizer (Web)**: Rename the `estimated-size` attribute to `estimated-item-size`, add `item-size`, and remove the
  `measure` attribute on items.
