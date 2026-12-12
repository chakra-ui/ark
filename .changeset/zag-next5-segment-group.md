---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **SegmentGroup**: Build on `@zag-js/segmented-control` instead of `@zag-js/radio-group`. Parts carry
  `data-segmented-control-*` instead of `data-radio-group-*`, so update selectors.

  ```diff
  - [data-radio-group-item] { }
  + [data-segmented-control-item] { }
  ```

- **SegmentGroup**: Render `SegmentGroup.Item` as a `button` with the `radio` role instead of a `label`. In React, the
  ref is `HTMLButtonElement`. In `@ark-ui/web`, wrap a `<button>` in `ark-segment-group-item` instead of a `<label>`.
- **SegmentGroup**: Remove `SegmentGroup.ItemControl` (`ark-segment-group-item-control`).
- **SegmentGroup**: Replace `SegmentGroup.ItemHiddenInput` with `SegmentGroup.HiddenInput`, rendered once inside the
  root. The value submits through one input instead of one per item.

  ```diff
   <SegmentGroup.Item value="react">
     <SegmentGroup.ItemText>React</SegmentGroup.ItemText>
  -  <SegmentGroup.ItemControl />
  -  <SegmentGroup.ItemHiddenInput />
   </SegmentGroup.Item>
  +<SegmentGroup.HiddenInput />
  ```

- **SegmentGroup**: Default `orientation` to `horizontal`.
- **SegmentGroup**: Add `loopFocus` (on by default, `loop-focus="false"` in `@ark-ui/web`) to stop arrow keys at the
  ends, and `Home` and `End` to move to the first and last item.
- **SegmentGroup**: Add `previewOnHover` (`preview-on-hover` in `@ark-ui/web`) to move the indicator to the hovered item
  until the pointer leaves the group.
