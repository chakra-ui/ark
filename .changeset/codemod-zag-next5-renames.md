---
'@ark-ui/codemod': patch
---

- Add prop-rename transforms for the zag next.5 renames: `date-picker-unavailable`, `floating-panel-default-position`,
  `image-cropper-default-crop`, `pin-input-validation-type`, `tags-input-normalize-value` and `item-remove-trigger`.
- Stop renaming Carousel `padding` to `itemSpacing`, which v6 no longer has. `padding` is left for you to move to CSS.
