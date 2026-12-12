---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **TagsInput**: Rename `ItemDeleteTrigger` to `ItemRemoveTrigger` (React, Solid, Svelte, Vue). The part attribute is
  now `data-tags-input-item-remove-trigger`, `ids.itemDeleteTrigger` is `ids.itemRemoveTrigger`, `data-delete-intent` is
  `data-remove-intent`, and the `deleteTagTriggerLabel` and `tagDeleted` translations are `removeTagTriggerLabel` and
  `tagRemoved`.

  ```diff
  - <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
  + <TagsInput.ItemRemoveTrigger>×</TagsInput.ItemRemoveTrigger>
  ```

- **TagsInput**: `HiddenInput` submits each tag as its own value under `name`, instead of one comma-separated string.
  Read them with `formData.getAll(name)`.

- **TagsInput**: Tags are no longer editable by default (React, Solid, Svelte, Vue). Set `editable` to keep inline
  editing.

  ```diff
  - <TagsInput.Root>
  + <TagsInput.Root editable>
  ```

- **TagsInput**: Rename `sanitizeValue` to `normalizeValue`.

- **TagsInput**: Remove a single tag with `api.removeValue(value)`. `api.clearValue()` now only removes every tag; it
  used to take an item id. `api.setValueAtIndex` and `api.clearInputValue` are removed: use
  `api.setValue(api.value.with(index, tag))` and `api.setInputValue('')`. `api.atMax` is now `api.isAtMax`.

- **TagsInput**: `onValueInvalid` reasons are kebab-case (`range-overflow`, `invalid-tag`), and a new `duplicate` reason
  reports a tag that already exists.

- **TagsInput**: Remove `onPointerDownOutside` and `onFocusOutside` (and the Vue `pointerDownOutside` and `focusOutside`
  events). `onInteractOutside` covers both, and its details hold `type`, `target` and `focusable` directly. The
  `TagsInputFocusOutsideEvent`, `TagsInputInteractOutsideEvent` and `TagsInputPointerDownOutsideEvent` types are
  replaced by `TagsInputInteractOutsideDetails`.

- **TagsInput**: Inside `Field.Root`, the field's helper and error text now describe the input through
  `aria-describedby`.

- **TagsInput (Web)**: Add the `removeValue(value)` method. `clearValue()` no longer takes an id. The
  `pointerdownoutside` and `focusoutside` events are removed.
