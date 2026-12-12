---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Editable**: Keep the text in your own state. `getValueText` fills the input when editing starts, and `onCommit`
  hands you the new text. `value`, `defaultValue`, `onValueChange`, `onValueCommit` and `onValueRevert` are removed, and
  `onCancel` replaces `onValueRevert`. `onCommit` no longer fires when the text didn't change.

  ```diff
  - <Editable.Root defaultValue="Hello" onValueCommit={(e) => save(e.value)}>
  + <Editable.Root getValueText={() => title} onCommit={(e) => setTitle(e.text)}>
  ```

- **Editable**: `Editable.Root` and `Editable.RootProvider` no longer render an element. Wrap the parts in your own
  element.
- **Editable**: Remove `Label`, `Area`, `Control`, `EditTrigger`, `SubmitTrigger` and `CancelTrigger`, with their part
  state types (`AreaState`, `InputState`, `LabelState`, `PreviewState`). Render your own buttons that call `edit()`,
  `commit()` and `cancel()` from `Editable.Context`, and call `preventDefault()` in `onInteractOutside` when the target
  is one of them. Name the input with `aria-label` or `Field.Label`.
- **Editable**: `Editable.Preview` no longer renders the text. Render it, with your own fallback, as its children, and
  set `placeholder` on `Editable.Input`.
- **Editable**: Replace `edit`, `defaultEdit` and `onEditChange` with `editingValue`, `defaultEditingValue` and
  `onEditingValueChange`. A single field uses `""` while editing and `null` otherwise. In Vue, `v-model:edit` becomes
  `v-model:editingValue`; in Svelte, `bind:edit` becomes `bind:editingValue`.
- **Editable**: Remove `placeholder`, `submitMode`, `selectOnFocus`, `autoResize`, `maxLength`, `name`, `form`,
  `readOnly`, `required`, `invalid` and `translations`. Use `canEdit` for read-only items, and set `maxLength`,
  `aria-required` and `aria-invalid` on the input. Inside `Field`, the input still gets `aria-invalid`, `aria-required`
  and `aria-describedby`, and a read-only field stops editing.
- **Editable**: `activationMode` defaults to `"click"`, `"none"` is now `"manual"`, and `"focus"` is removed. Enter,
  Space and F2 on the focused preview start editing.
- **Editable**: Replace `onPointerDownOutside` and `onFocusOutside` with `onInteractOutside`. Its details hold `type`,
  `target` and `focusable` directly.
- **Editable**: Add `canEdit` and `validate`. Rename the exported `EditChangeDetails` and `ValueChangeDetails` types to
  `EditingValueChangeDetails`, `CommitDetails` and `CancelDetails`, and `InteractOutsideEvent` to
  `InteractOutsideDetails`.
- **Editable**: In `@ark-ui/web`, `<ark-editable>` reads its text from the `value` attribute (or a `getValueText`
  property), emits `commit`, `cancel` and `editingvaluechange`, and has `edit()`, `commit()` and `cancel()` methods. The
  `ark-editable-label`, `-area`, `-control` and trigger elements are removed.
