---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Collection**: `createListCollection`, `createGridCollection`, `createPageListCollection` and `createTreeCollection`
  now call Zag's collection factories. The `ListCollection`, `GridCollection`, `PageListCollection` and
  `TreeCollection` exports stay types only.
- **Collection**: Replace `collection.search(key, { state, currentValue, timeout })` with
  `collection.findByText(query, { activeValue })`, a plain lookup with no typeahead timer.

  ```diff
  - collection.search(event.key, { state, currentValue: highlightedValue })
  + collection.findByText(query, { activeValue: highlightedValue })
  ```

- **Collection**: Remove `ListCollection.navigate()`. Use `createListNavigation(collection, { before, after })` from
  `@zag-js/collection`.
- **Collection**: `GridCollection.getNextRowValue` and `getPreviousRowValue` return `null` at the edge instead of the
  same value, and `columnCount` is read-only. Create a new collection to change the column count.
- **Collection**: Treat the array from `getVisibleNodes()` as read-only. It is shared between calls.
- **Collection**: Add `findByPrefix`, `getEnabledValues`, and the select-all and tree checked-state helpers from Zag.
- **Collection**: Fix `moveBefore` and `moveAfter` corrupting the list when a moved value isn't in the collection, and
  `useListSelection`'s `canSelect` allowing disabled items.
