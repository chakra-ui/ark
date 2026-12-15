---
'@ark-ui/codemod': patch
---

- Add transforms for the zag next.5 changes that map one to one: `final-focus` (`restoreFocus={false}` →
  `finalFocusEl={false}`, and Popover `autoFocus={false}` → `initialFocusEl={false}`), `rating-group-step` (`allowHalf`
  → `step={0.5}`), `editable-activation-mode` (`"none"` → `"manual"`), `file-upload-page-drop`
  (`preventDocumentDrop={false}` → `pageDropBehavior="allow"`), `combobox-auto-highlight`
  (`inputBehavior="autohighlight"` → `autoHighlight`) and `virtualizer-measure` (removes `measure`). A value they can't
  map, such as a variable, is left in place and reported.
- Add `manual-props`, which changes nothing and lists every removed prop that needs a hand rewrite, such as the
  outside-dismiss props replaced by `dismissable`, `trapFocus` and `preventScroll` replaced by `modal`, and the Editable
  props that moved to your own state.
