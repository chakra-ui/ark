---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Menu**: Replace `onEscapeKeyDown`, `onInteractOutside`, `onPointerDownOutside`, `onFocusOutside` and
  `onRequestDismiss` with `dismissable`: a boolean, or a function that gets the `reason` and `target` and returns
  `false` to keep the menu open. In Vue the matching events are removed, and in Web the matching DOM events.
- **Menu**: Remove the `FocusOutsideEvent`, `InteractOutsideEvent` and `PointerDownOutsideEvent` types. Use
  `DismissDetails` for the `dismissable` function.
- **Menu**: Render the items inside `Menu.List`, which is what scrolls, so a filter input, header or footer stays in
  place.

  ```diff
    <Menu.Content>
  -   <Menu.Item value="edit">Edit</Menu.Item>
  +   <Menu.List>
  +     <Menu.Item value="edit">Edit</Menu.Item>
  +   </Menu.List>
    </Menu.Content>
  ```

- **Menu**: Add `modal` to block outside pointers and lock scroll while a root menu is open, plus `parentId`,
  `persistentElements` and `pageSize` for Page Up and Page Down.
- **Menu**: Allow `false` for `initialFocusEl` and `finalFocusEl` to leave focus where it is.
