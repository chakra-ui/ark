---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **FileUpload**: Rename `ItemDeleteTrigger` to `ItemRemoveTrigger` and `api.deleteFile` to `api.removeFile`. The part
  attribute is now `data-file-upload-item-remove-trigger`, and in Web the tag is `ark-file-upload-item-remove-trigger`.

  ```diff
  - <FileUpload.ItemDeleteTrigger />
  + <FileUpload.ItemRemoveTrigger />
  ```

- **FileUpload**: Add `multiple` to choose more than one file. `maxFiles` now only caps the list and defaults to
  `Infinity`. Without `multiple`, a new file replaces the current one.

  ```diff
  - <FileUpload.Root maxFiles={5}>
  + <FileUpload.Root multiple maxFiles={5}>
  ```

- **FileUpload**: When more files arrive than fit, keep the first valid ones and reject only the rest with
  `TOO_MANY_FILES`.
- **FileUpload**: `onFileAccept` gets only the files just accepted, `onFileReject` fires only for new rejections, and
  the new `onFileRemove` fires for files that leave the list. All callbacks get a `reason`.
- **FileUpload**: Replace `preventDocumentDrop` with `pageDropBehavior` (`"prevent"`, `"accept"` or `"allow"`). In Web,
  use the `page-drop-behavior` attribute.

  ```diff
  - <FileUpload.Root preventDocumentDrop={false}>
  + <FileUpload.Root pageDropBehavior="allow">
  ```

- **FileUpload**: Add `TRANSFORM_FAILED` to `FileUploadFileError`, so a `Record<FileUploadFileError, string>` needs it.
- **FileUpload**: Add the `form` prop, and export the `FileUploadFileRemoveDetails` and
  `FileUploadPageDropBehavior` types.
