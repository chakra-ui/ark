---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **ImageCropper**: Rename `initialCrop` to `defaultCrop`.

  ```diff
  - <ImageCropper.Root initialCrop={{ x: 50, y: 30, width: 200, height: 120 }}>
  + <ImageCropper.Root defaultCrop={{ x: 50, y: 30, width: 200, height: 120 }}>
  ```

- **ImageCropper**: Rename the `ImageCropperHandlePosition` type to `ImageCropperHandlePlacement`.
- **ImageCropper**: `getCropData()` measures in the flipped, then rotated image, and its `rotate` is now `rotation`.
