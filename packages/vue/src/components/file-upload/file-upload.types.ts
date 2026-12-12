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
   * The id of the form the file input belongs to, when it isn't inside it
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
   * Whether more than one file can be chosen
   * @default false
   */
  multiple?: boolean
  /**
   * The name of the underlying file input
   */
  name?: string
  /**
   * What happens to files dropped on the page outside the dropzone:
   * - `prevent`: they're ignored, so the browser doesn't open them
   * - `accept`: they're added, so the whole page works as a dropzone; the dropzone only shows the drag
   * - `allow`: they're left to the browser
   *
   * Drops on file inputs, editable fields, other dropzones, or ones another handler took are left alone.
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
   * Function to transform the accepted files before they're added.
   * `signal` aborts when the transform is superseded, cleared or unmounted.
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
   * Function called with the files just accepted
   */
  fileAccept: [details: fileUpload.FileAcceptDetails]
  /**
   * Function called with the new accepted and rejected files when either changes
   */
  fileChange: [details: fileUpload.FileChangeDetails]
  /**
   * Function called with the files just rejected
   */
  fileReject: [details: fileUpload.FileRejectDetails]
  /**
   * Function called with the files just removed from the accepted files
   */
  fileRemove: [details: fileUpload.FileRemoveDetails]
  /**
   * Function called when the accepted files change
   */
  'update:acceptedFiles': [files: File[]]
}
