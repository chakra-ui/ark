---
'@ark-ui/solid': patch
---

- Fix Solid logging `STRICT_READ_UNTRACKED` warnings from inside Ark, e.g. when a dialog, menu or date input renders.

- **DateInput**: Fix the segment passed to `DateInput.SegmentContext` not updating when you read it in JSX.

- **FileUpload**: Fix `FileUpload.ItemPreview` not updating when `type` or the file changes.

- **Frame**: Fix children not updating when they read a signal directly.

- **Listbox**: Fix props passed to `Listbox.ValueText` not updating.

- **Toc**: Fix props passed to `Toc.Nav` not updating.
