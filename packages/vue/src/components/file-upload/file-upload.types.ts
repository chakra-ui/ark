import type * as fileUpload from '@zag-js/file-upload'

export interface RootProps {
  /**
   * The accept file types
   */
  accept?: Record<string, string[]> | fileUpload.FileMimeType | fileUpload.FileMimeType[]
  /**
   * The controlled accepted files
   */
  acceptedFiles?: File[]
  /**
   * Whether to allow drag and drop in the dropzone element
   * @default true
   */
  allowDrop?: boolean
  /**
   * The default camera to use when capturing media
   */
  capture?: 'user' | 'environment'
  /**
   * The default accepted files when rendered.
   * Use when you don't need to control the accepted files of the input.
   */
  defaultAcceptedFiles?: File[]
  /**
   * Whether to accept directories, only works in webkit browsers
   */
  directory?: boolean
  /**
   * Whether the file input is disabled
   */
  disabled?: boolean
  /**
   * The id of the form that the hidden input belongs to, when it isn't inside it.
   */
  form?: string
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements. Useful for composition.
   */
  ids?: fileUpload.ElementIds
  /**
   * Whether the file input is invalid
   */
  invalid?: boolean
  /**
   * The current locale. Based on the BCP 47 definition.
   * @default "en-US"
   */
  locale?: string
  /**
   * The maximum file size in bytes
   *
   * @default Infinity
   */
  maxFileSize?: number
  /**
   * The most files the list can hold, when `multiple` is set
   * @default Infinity
   */
  maxFiles?: number
  /**
   * The minimum file size in bytes
   *
   * @default 0
   */
  minFileSize?: number
  /**
   * Whether more than one file can be chosen. Without it, a new file replaces the current one.
   * @default false
   */
  multiple?: boolean
  /**
   * The name of the underlying file input
   */
  name?: string
  /**
   * What to do with files dropped outside the dropzone. `"prevent"` ignores them, `"accept"` adds them so the whole
   * page works as a dropzone, and `"allow"` leaves them to the browser.
   * @default "prevent"
   */
  pageDropBehavior?: fileUpload.PageDropBehavior
  /**
   * Whether the file input is read-only
   */
  readOnly?: boolean
  /**
   * Whether the file input is required
   */
  required?: boolean
  /**
   * Function to transform the accepted files to apply transformations
   */
  transformFiles?: (files: File[], details: fileUpload.TransformFilesDetails) => Promise<File[]>
  /**
   * The localized messages to use.
   */
  translations?: fileUpload.IntlTranslations
  /**
   * Function to validate a file
   */
  validate?: (file: File, details: fileUpload.FileValidateDetails) => fileUpload.FileError[] | null
}

export type RootEmits = {
  /**
   * Function called when the file is accepted
   */
  fileAccept: [details: fileUpload.FileAcceptDetails]
  /**
   * Function called when the value changes, whether accepted or rejected
   */
  fileChange: [details: fileUpload.FileChangeDetails]
  /**
   * Function called when the file is rejected
   */
  fileReject: [details: fileUpload.FileRejectDetails]
  /**
   * Function called when files leave the list
   */
  fileRemove: [details: fileUpload.FileRemoveDetails]
  /**
   * Function called when the accepted files change
   */
  'update:acceptedFiles': [files: File[]]
}
