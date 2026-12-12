---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Combobox**: Replace `inputBehavior` with `autoHighlight`. In `@ark-ui/web`, the `input-behavior` attribute becomes
  `auto-highlight`.

  ```diff
  - <Combobox.Root inputBehavior="autohighlight">
  + <Combobox.Root autoHighlight>
  ```

- **Combobox**: Remove inline completion (`inputBehavior="autocomplete"`) and `alwaysSubmitOnEnter`. Zag moved them to
  its new autocomplete machine, which Ark doesn't ship yet. The inline autocomplete example is removed.

- **Combobox**: Add `Combobox.HiddenInput` (`ark-combobox-hidden-input` in web). Render it to submit the value with a
  form. The form now gets the item's value instead of its label, `name`, `form` and `required` move to the hidden input,
  and with `multiple` it submits one entry per selected value.

  ```diff
    <Combobox.Control>
      <Combobox.Input />
  +   <Combobox.HiddenInput />
    </Combobox.Control>
  ```

- **Combobox**: Replace `onInteractOutside`, `onPointerDownOutside` and `onFocusOutside` with `dismissable`, a boolean
  or a function given the `reason` and `target`. Return `false` to keep the list open. The `FocusOutsideEvent`,
  `InteractOutsideEvent` and `PointerDownOutsideEvent` types are removed; use `DismissDetails`. In Vue, the
  `focusOutside`, `interactOutside` and `pointerDownOutside` events are removed. In web, the `pointerdownoutside`,
  `focusoutside` and `interactoutside` events are removed, and `dismissable="false"` keeps the list open.

  ```diff
  - <Combobox.Root onInteractOutside={(event) => event.preventDefault()}>
  + <Combobox.Root dismissable={({ reason }) => !['interact-outside', 'focus-outside'].includes(reason)}>
  ```

- **Combobox**: Emptying the input now clears a single selection. `Escape` brings it back while the list is open.

- **Combobox**: Add `maxSelected`, `onCreate` and `pageSize` props.

- **Combobox**: Pass the surrounding `Field` to the combobox, so the input's `aria-labelledby` and `aria-describedby`
  come from the field.
