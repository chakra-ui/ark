---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
---

- **SegmentGroup**: Build on `@zag-js/segmented-control` instead of `@zag-js/radio-group`. Parts carry
  `data-segmented-control-*` instead of `data-radio-group-*`, so update selectors.

  ```diff
  - [data-radio-group-item] { }
  + [data-segmented-control-item] { }
  ```

- **SegmentGroup**: Render `SegmentGroup.Item` as a `button` with the `radio` role instead of a `label`. In React, the
  ref is `HTMLButtonElement`.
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
- **SegmentGroup**: Add `loopFocus` (on by default) to stop arrow keys at the ends, and `Home` and `End` to move to the
  first and last item.
- **SegmentGroup**: Add `previewOnHover` to move the indicator to the hovered item until the pointer leaves the group.
